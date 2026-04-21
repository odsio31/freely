from django.utils import timezone
from rest_framework import generics, status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from .models import Deliverable
from .serializers import DeliverableSerializer, DeliverableReviewSerializer
from apps.users.permissions import IsFreelancer, IsClient
from apps.notifications.utils import create_notification


class DeliverableListCreateView(generics.ListCreateAPIView):
    serializer_class = DeliverableSerializer

    def get_queryset(self):
        user = self.request.user
        if user.role == "freelancer":
            return Deliverable.objects.filter(freelancer=user).select_related("project", "freelancer")
        if user.role == "client":
            return Deliverable.objects.filter(project__client=user).select_related("project", "freelancer")
        return Deliverable.objects.all().select_related("project", "freelancer")

    def get_permissions(self):
        if self.request.method == "POST":
            return [IsAuthenticated(), IsFreelancer()]
        return [IsAuthenticated()]

    def perform_create(self, serializer):
        deliverable = serializer.save(freelancer=self.request.user)
        create_notification(
            user=deliverable.project.client,
            type="deliverable_submitted",
            title="New deliverable submitted",
            message=f"{self.request.user.full_name} submitted: {deliverable.title}",
            extra={"deliverable_id": deliverable.id, "project_id": deliverable.project.id},
        )


class DeliverableDetailView(generics.RetrieveUpdateAPIView):
    serializer_class = DeliverableSerializer

    def get_queryset(self):
        user = self.request.user
        if user.role == "freelancer":
            return Deliverable.objects.filter(freelancer=user)
        if user.role == "client":
            return Deliverable.objects.filter(project__client=user)
        return Deliverable.objects.all()


@api_view(["POST"])
@permission_classes([IsAuthenticated, IsClient])
def review_deliverable(request, pk):
    try:
        deliverable = Deliverable.objects.get(pk=pk, project__client=request.user)
    except Deliverable.DoesNotExist:
        return Response({"detail": "Not found."}, status=404)

    serializer = DeliverableReviewSerializer(data=request.data)
    if not serializer.is_valid():
        return Response(serializer.errors, status=400)

    action = serializer.validated_data["action"]
    notes = serializer.validated_data.get("reviewer_notes", "")

    status_map = {
        "approve": Deliverable.Status.APPROVED,
        "reject": Deliverable.Status.REJECTED,
        "request_revision": Deliverable.Status.REVISION_REQUESTED,
    }
    deliverable.status = status_map[action]
    deliverable.reviewer_notes = notes
    deliverable.reviewed_at = timezone.now()
    deliverable.save()

    notif_messages = {
        "approve": ("Deliverable approved ✅", f"Your deliverable '{deliverable.title}' was approved!"),
        "reject": ("Deliverable rejected", f"Your deliverable '{deliverable.title}' was rejected."),
        "request_revision": ("Revision requested", f"A revision was requested for '{deliverable.title}'."),
    }
    title, message = notif_messages[action]
    create_notification(
        user=deliverable.freelancer,
        type=f"deliverable_{action}",
        title=title,
        message=message,
        extra={"deliverable_id": deliverable.id},
    )

    return Response(DeliverableSerializer(deliverable, context={"request": request}).data)
