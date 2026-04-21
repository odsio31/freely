from django.db.models import Q
from rest_framework import generics, status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from .models import Payment
from .serializers import PaymentSerializer, PaymentRequestSerializer, PaymentStatusUpdateSerializer
from apps.users.permissions import IsClient, IsAdmin
from apps.notifications.utils import create_notification


class PaymentListView(generics.ListAPIView):
    serializer_class = PaymentSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        if user.role == "admin":
            return Payment.objects.all().select_related("client", "freelancer", "project")
        return Payment.objects.filter(
            Q(client=user) | Q(freelancer=user)
        ).select_related("client", "freelancer", "project")


@api_view(["POST"])
@permission_classes([IsAuthenticated, IsClient])
def request_payment(request):
    serializer = PaymentRequestSerializer(data=request.data, context={"request": request})
    if serializer.is_valid():
        payment = serializer.save()
        create_notification(
            user=payment.freelancer,
            type="payment_requested",
            title="Payment initiated 💰",
            message=f"A payment of {int(payment.amount_dzd):,} DZD has been initiated for '{payment.project.title}'.",
            extra={"payment_id": payment.id, "project_id": payment.project.id},
        )
        return Response(PaymentSerializer(payment, context={"request": request}).data, status=201)
    return Response(serializer.errors, status=400)


@api_view(["PUT"])
@permission_classes([IsAuthenticated, IsAdmin])
def update_payment_status(request, pk):
    try:
        payment = Payment.objects.get(pk=pk)
    except Payment.DoesNotExist:
        return Response({"detail": "Payment not found."}, status=404)

    serializer = PaymentStatusUpdateSerializer(data=request.data)
    if not serializer.is_valid():
        return Response(serializer.errors, status=400)

    data = serializer.validated_data
    payment.status = data["status"]
    if "transaction_id" in data:
        payment.transaction_id = data["transaction_id"]
    if "notes" in data:
        payment.notes = data["notes"]
    payment.save()

    if data["status"] == "completed":
        # Update freelancer earnings
        fp = getattr(payment.freelancer, "freelancer_profile", None)
        if fp:
            fp.total_earnings += payment.amount_dzd
            fp.save(update_fields=["total_earnings"])

        create_notification(
            user=payment.freelancer,
            type="payment_completed",
            title="Payment received ✅",
            message=f"You received {int(payment.amount_dzd):,} DZD for '{payment.project.title}'.",
            extra={"payment_id": payment.id},
        )

    return Response(PaymentSerializer(payment, context={"request": request}).data)
