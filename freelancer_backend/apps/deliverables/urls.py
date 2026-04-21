from django.urls import path
from .views import DeliverableListCreateView, DeliverableDetailView, review_deliverable

urlpatterns = [
    path("", DeliverableListCreateView.as_view(), name="deliverable-list"),
    path("<int:pk>/", DeliverableDetailView.as_view(), name="deliverable-detail"),
    path("<int:pk>/review/", review_deliverable, name="deliverable-review"),
]
