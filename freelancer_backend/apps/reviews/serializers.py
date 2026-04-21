from rest_framework import serializers
from .models import Review
from apps.users.serializers import UserMiniSerializer


class ReviewSerializer(serializers.ModelSerializer):
    reviewer = UserMiniSerializer(read_only=True)
    reviewed_user = UserMiniSerializer(read_only=True)
    reviewed_user_id = serializers.IntegerField(write_only=True)

    class Meta:
        model = Review
        fields = [
            "id", "reviewer", "reviewed_user", "reviewed_user_id",
            "project", "rating", "comment", "created_at",
        ]
        read_only_fields = ["id", "reviewer", "created_at"]

    def validate(self, data):
        request = self.context["request"]
        reviewer = request.user
        reviewed_user_id = data.get("reviewed_user_id")
        project = data.get("project")

        if reviewer.id == reviewed_user_id:
            raise serializers.ValidationError("You cannot review yourself.")

        if Review.objects.filter(reviewer=reviewer, project=project).exists():
            raise serializers.ValidationError("You have already reviewed this project.")

        return data

    def create(self, validated_data):
        from apps.users.models import User
        reviewed_user_id = validated_data.pop("reviewed_user_id")
        try:
            reviewed_user = User.objects.get(pk=reviewed_user_id)
        except User.DoesNotExist:
            raise serializers.ValidationError({"reviewed_user_id": "User not found."})
        validated_data["reviewer"] = self.context["request"].user
        validated_data["reviewed_user"] = reviewed_user
        return super().create(validated_data)
