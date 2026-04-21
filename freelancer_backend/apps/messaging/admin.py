from django.contrib import admin
from .models import Message


@admin.register(Message)
class MessageAdmin(admin.ModelAdmin):
    list_display = ["sender", "receiver", "is_read", "created_at", "content_preview"]
    list_filter = ["is_read"]
    search_fields = ["sender__username", "receiver__username"]

    def content_preview(self, obj):
        return obj.content[:60]
    content_preview.short_description = "Content"
