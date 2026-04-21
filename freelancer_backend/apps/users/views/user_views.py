from rest_framework import generics, filters, status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from django_filters.rest_framework import DjangoFilterBackend

from apps.users.models import User, FreelancerProfile, PortfolioProject
from apps.users.serializers import (
    UserSerializer,
    FreelancerProfileSerializer,
    PortfolioProjectSerializer,
)
from apps.users.permissions import IsAdmin
from apps.reviews.serializers import ReviewSerializer


# ── Admin: list all users ─────────────────────────────────────────────────────
class UserListView(generics.ListAPIView):
    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = [IsAuthenticated, IsAdmin]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ["role", "is_verified", "is_active"]
    search_fields = ["username", "email", "first_name", "last_name"]
    ordering_fields = ["date_joined", "username"]


class UserDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = User.objects.all()
    serializer_class = UserSerializer

    def get_permissions(self):
        if self.request.method == "DELETE":
            return [IsAuthenticated(), IsAdmin()]
        return [IsAuthenticated()]

    def get_serializer_class(self):
        from apps.users.serializers import UpdateProfileSerializer
        if self.request.method in ("PUT", "PATCH"):
            return UpdateProfileSerializer
        return UserSerializer

    def destroy(self, request, *args, **kwargs):
        instance = self.get_object()
        if instance == request.user:
            return Response(
                {"detail": "You cannot delete your own account."},
                status=status.HTTP_400_BAD_REQUEST,
            )
        self.perform_destroy(instance)
        return Response(status=status.HTTP_204_NO_CONTENT)


# ── Freelancer list + detail ──────────────────────────────────────────────────
class FreelancerListView(generics.ListAPIView):
    serializer_class = UserSerializer
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    search_fields = [
        "username", "first_name", "last_name",
        "freelancer_profile__skills", "freelancer_profile__title",
    ]
    ordering_fields = [
        "freelancer_profile__rating",
        "freelancer_profile__hourly_rate",
        "freelancer_profile__total_reviews",
    ]

    def get_queryset(self):
        qs = User.objects.filter(role="freelancer").select_related("freelancer_profile")
        availability = self.request.query_params.get("availability")
        min_rate = self.request.query_params.get("min_rate")
        max_rate = self.request.query_params.get("max_rate")
        min_rating = self.request.query_params.get("min_rating")
        skill = self.request.query_params.get("skill")

        if availability:
            qs = qs.filter(freelancer_profile__availability=availability)
        if min_rate:
            qs = qs.filter(freelancer_profile__hourly_rate__gte=min_rate)
        if max_rate:
            qs = qs.filter(freelancer_profile__hourly_rate__lte=max_rate)
        if min_rating:
            qs = qs.filter(freelancer_profile__rating__gte=min_rating)
        if skill:
            qs = qs.filter(freelancer_profile__skills__contains=skill)
        return qs


class FreelancerDetailView(generics.RetrieveAPIView):
    serializer_class = UserSerializer

    def get_queryset(self):
        return User.objects.filter(role="freelancer").select_related("freelancer_profile")


class FreelancerPortfolioView(generics.ListAPIView):
    serializer_class = PortfolioProjectSerializer

    def get_queryset(self):
        user_id = self.kwargs["pk"]
        return PortfolioProject.objects.filter(freelancer__user_id=user_id)


class FreelancerReviewsView(generics.ListAPIView):
    def get_queryset(self):
        from apps.reviews.models import Review
        return Review.objects.filter(reviewed_user_id=self.kwargs["pk"])

    def get_serializer_class(self):
        return ReviewSerializer
