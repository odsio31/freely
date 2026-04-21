from django.contrib import admin
from .models import Project, ProjectApplication


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ["title", "client", "category", "status", "budget_min", "budget_max", "created_at"]
    list_filter = ["status", "category"]
    search_fields = ["title", "client__username"]


@admin.register(ProjectApplication)
class ProjectApplicationAdmin(admin.ModelAdmin):
    list_display = ["freelancer", "project", "proposed_rate", "status", "created_at"]
    list_filter = ["status"]
