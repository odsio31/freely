from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from .models import SubscriptionPlan, Subscription
from .serializers import SubscriptionPlanSerializer, SubscriptionSerializer, SubscribeSerializer


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def plans_list(request):
    plans = SubscriptionPlan.objects.filter(is_active=True)
    return Response(SubscriptionPlanSerializer(plans, many=True).data)


@api_view(["POST"])
@permission_classes([IsAuthenticated])
def subscribe(request):
    serializer = SubscribeSerializer(data=request.data, context={"request": request})
    if serializer.is_valid():
        subscription = serializer.create(serializer.validated_data)
        return Response(SubscriptionSerializer(subscription).data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def my_subscription(request):
    sub = Subscription.objects.filter(user=request.user, is_active=True).first()
    if not sub:
        return Response({"detail": "No active subscription.", "subscription": None})
    return Response(SubscriptionSerializer(sub).data)
