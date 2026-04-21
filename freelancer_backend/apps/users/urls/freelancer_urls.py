from django.urls import path
from apps.users.views.user_views import (
    FreelancerListView,
    FreelancerDetailView,
    FreelancerPortfolioView,
    FreelancerReviewsView,
)

urlpatterns = [
    path("", FreelancerListView.as_view(), name="freelancer-list"),
    path("<int:pk>/", FreelancerDetailView.as_view(), name="freelancer-detail"),
    path("<int:pk>/portfolio/", FreelancerPortfolioView.as_view(), name="freelancer-portfolio"),
    path("<int:pk>/reviews/", FreelancerReviewsView.as_view(), name="freelancer-reviews"),
]
