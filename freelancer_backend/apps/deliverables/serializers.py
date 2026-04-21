from rest_framework import serializers
from .models import Deliverable
from apps.users.serializers import UserMiniSerializer


class DeliverableSerializer(serializers.ModelSerializer):
    freelancer = UserMiniSerializer(read_only=True)
    project_title = serializers.CharField(source="project.title", read_only=True)

    class Meta:
        model = Deliverable
        fields = [
            "id", "project", "project_title", "freelancer",
            "title", "description", "file_url", "file_upload",
            "status", "submitted_at", "reviewed_at", "reviewer_notes",
        ]
        read_only_fields = [
            "id", "freelancer", "status", "submitted_at", "reviewed_at"
        ]


class DeliverableReviewSerializer(serializers.Serializer):
    action = serializers.ChoiceField(choices=["approve", "reject", "request_revision"])
    reviewer_notes = serializers.CharField(required=False, allow_blank=True)
