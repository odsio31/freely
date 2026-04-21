from django.urls import path
from .views import (
    ProjectListCreateView,
    ProjectDetailView,
    apply_to_project,
    project_applications,
    accept_application,
    reject_application,
)

urlpatterns = [
    path("", ProjectListCreateView.as_view(), name="project-list"),
    path("<int:pk>/", ProjectDetailView.as_view(), name="project-detail"),
    path("<int:pk>/apply/", apply_to_project, name="project-apply"),
    path("<int:pk>/applications/", project_applications, name="project-applications"),
    path("<int:pk>/applications/<int:app_id>/accept/", accept_application, name="application-accept"),
    path("<int:pk>/applications/<int:app_id>/reject/", reject_application, name="application-reject"),
]
