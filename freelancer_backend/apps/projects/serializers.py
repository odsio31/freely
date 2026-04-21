from rest_framework import serializers
from .models import Project, ProjectApplication
from apps.users.serializers import UserMiniSerializer


class ProjectApplicationSerializer(serializers.ModelSerializer):
    freelancer = UserMiniSerializer(read_only=True)

    class Meta:
        model = ProjectApplication
        fields = [
            "id", "project", "freelancer", "cover_letter",
            "proposed_rate", "status", "created_at",
        ]
        read_only_fields = ["id", "freelancer", "status", "created_at"]


class ProjectSerializer(serializers.ModelSerializer):
    client = UserMiniSerializer(read_only=True)
    assigned_freelancer = UserMiniSerializer(read_only=True)
    applications_count = serializers.SerializerMethodField()
    budget_display = serializers.SerializerMethodField()

    class Meta:
        model = Project
        fields = [
            "id", "client", "title", "description", "category",
            "budget_min", "budget_max", "budget_display",
            "status", "deadline", "required_skills",
            "assigned_freelancer", "applications_count",
            "created_at", "updated_at",
        ]
        read_only_fields = ["id", "client", "created_at", "updated_at"]

    def get_applications_count(self, obj):
        return obj.applications.count()

    def get_budget_display(self, obj):
        if obj.budget_min == obj.budget_max:
            return f"{int(obj.budget_min):,} DZD"
        return f"{int(obj.budget_min):,} – {int(obj.budget_max):,} DZD"

    def create(self, validated_data):
        validated_data["client"] = self.context["request"].user
        return super().create(validated_data)


class ProjectCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Project
        fields = [
            "title", "description", "category",
            "budget_min", "budget_max", "deadline", "required_skills",
        ]

    def create(self, validated_data):
        validated_data["client"] = self.context["request"].user
        return super().create(validated_data)
