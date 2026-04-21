from rest_framework import generics, filters, status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from django_filters.rest_framework import DjangoFilterBackend
from django_filters import rest_framework as dfilters

from .models import Project, ProjectApplication
from .serializers import ProjectSerializer, ProjectCreateSerializer, ProjectApplicationSerializer
from apps.users.permissions import IsClient, IsFreelancer
from apps.notifications.utils import create_notification


class ProjectFilter(dfilters.FilterSet):
    status = dfilters.CharFilter(field_name="status")
    category = dfilters.CharFilter(field_name="category")
    min_budget = dfilters.NumberFilter(field_name="budget_min", lookup_expr="gte")
    max_budget = dfilters.NumberFilter(field_name="budget_max", lookup_expr="lte")
    skill = dfilters.CharFilter(method="filter_skill")

    def filter_skill(self, queryset, name, value):
        return queryset.filter(required_skills__contains=value)

    class Meta:
        model = Project
        fields = ["status", "category"]


class ProjectListCreateView(generics.ListCreateAPIView):
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_class = ProjectFilter
    search_fields = ["title", "description"]
    ordering_fields = ["created_at", "budget_min", "budget_max"]

    def get_queryset(self):
        qs = Project.objects.select_related("client", "assigned_freelancer")
        # Clients see their own projects too; freelancers see open ones
        user = self.request.user
        if user.role == "client":
            return qs  # All open + their own
        if user.role == "freelancer":
            return qs.filter(status="open")
        return qs  # Admin sees all

    def get_serializer_class(self):
        if self.request.method == "POST":
            return ProjectCreateSerializer
        return ProjectSerializer

    def get_permissions(self):
        if self.request.method == "POST":
            return [IsAuthenticated(), IsClient()]
        return [IsAuthenticated()]


class ProjectDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Project.objects.select_related("client", "assigned_freelancer")

    def get_serializer_class(self):
        if self.request.method in ("PUT", "PATCH"):
            return ProjectCreateSerializer
        return ProjectSerializer

    def get_permissions(self):
        if self.request.method in ("PUT", "PATCH", "DELETE"):
            return [IsAuthenticated(), IsClient()]
        return [IsAuthenticated()]

    def perform_destroy(self, instance):
        if instance.client != self.request.user and self.request.user.role != "admin":
            from rest_framework.exceptions import PermissionDenied
            raise PermissionDenied("You do not own this project.")
        instance.delete()


# ── Applications ──────────────────────────────────────────────────────────────
@api_view(["POST"])
@permission_classes([IsAuthenticated, IsFreelancer])
def apply_to_project(request, pk):
    try:
        project = Project.objects.get(pk=pk, status="open")
    except Project.DoesNotExist:
        return Response({"detail": "Project not found or not open."}, status=404)

    if ProjectApplication.objects.filter(project=project, freelancer=request.user).exists():
        return Response({"detail": "You already applied to this project."}, status=400)

    serializer = ProjectApplicationSerializer(data=request.data, context={"request": request})
    if serializer.is_valid():
        app = serializer.save(freelancer=request.user, project=project)
        create_notification(
            user=project.client,
            type="application",
            title="New application received",
            message=f"{request.user.full_name} applied to your project: {project.title}",
            extra={"project_id": project.id, "application_id": app.id},
        )
        return Response(ProjectApplicationSerializer(app).data, status=201)
    return Response(serializer.errors, status=400)


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def project_applications(request, pk):
    try:
        project = Project.objects.get(pk=pk)
    except Project.DoesNotExist:
        return Response({"detail": "Project not found."}, status=404)

    if project.client != request.user and request.user.role != "admin":
        return Response({"detail": "Permission denied."}, status=403)

    apps = ProjectApplication.objects.filter(project=project).select_related("freelancer")
    return Response(ProjectApplicationSerializer(apps, many=True, context={"request": request}).data)


@api_view(["PUT"])
@permission_classes([IsAuthenticated, IsClient])
def accept_application(request, pk, app_id):
    try:
        project = Project.objects.get(pk=pk, client=request.user)
        app = ProjectApplication.objects.get(pk=app_id, project=project)
    except (Project.DoesNotExist, ProjectApplication.DoesNotExist):
        return Response({"detail": "Not found."}, status=404)

    # Reject all other applications
    ProjectApplication.objects.filter(project=project).exclude(pk=app_id).update(status="rejected")
    app.status = "accepted"
    app.save()

    project.status = "in_progress"
    project.assigned_freelancer = app.freelancer
    project.save()

    create_notification(
        user=app.freelancer,
        type="application_accepted",
        title="Application accepted! 🎉",
        message=f"Your application for '{project.title}' was accepted.",
        extra={"project_id": project.id},
    )
    return Response(ProjectApplicationSerializer(app).data)


@api_view(["PUT"])
@permission_classes([IsAuthenticated, IsClient])
def reject_application(request, pk, app_id):
    try:
        project = Project.objects.get(pk=pk, client=request.user)
        app = ProjectApplication.objects.get(pk=app_id, project=project)
    except (Project.DoesNotExist, ProjectApplication.DoesNotExist):
        return Response({"detail": "Not found."}, status=404)

    app.status = "rejected"
    app.save()

    create_notification(
        user=app.freelancer,
        type="application_rejected",
        title="Application update",
        message=f"Your application for '{project.title}' was not selected this time.",
        extra={"project_id": project.id},
    )
    return Response(ProjectApplicationSerializer(app).data)
