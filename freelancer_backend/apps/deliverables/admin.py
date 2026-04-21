from django.contrib import admin
from .models import Deliverable


@admin.register(Deliverable)
class DeliverableAdmin(admin.ModelAdmin):
    list_display = ["title", "project", "freelancer", "status", "submitted_at"]
    list_filter = ["status"]
    search_fields = ["title", "freelancer__username", "project__title"]
