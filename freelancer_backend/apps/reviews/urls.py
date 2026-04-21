from django.urls import path
from .views import ReviewCreateView, UserReviewsListView

urlpatterns = [
    path("", ReviewCreateView.as_view(), name="review-create"),
    path("<int:user_id>/", UserReviewsListView.as_view(), name="user-reviews"),
]
