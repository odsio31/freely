from rest_framework import serializers
from .models import Message
from apps.users.serializers import UserMiniSerializer


class MessageSerializer(serializers.ModelSerializer):
    sender = UserMiniSerializer(read_only=True)
    receiver = UserMiniSerializer(read_only=True)
    receiver_id = serializers.IntegerField(write_only=True)

    class Meta:
        model = Message
        fields = [
            "id", "sender", "receiver", "receiver_id",
            "project", "content", "is_read", "created_at",
        ]
        read_only_fields = ["id", "sender", "is_read", "created_at"]

    def create(self, validated_data):
        from apps.users.models import User
        receiver_id = validated_data.pop("receiver_id")
        try:
            receiver = User.objects.get(pk=receiver_id)
        except User.DoesNotExist:
            raise serializers.ValidationError({"receiver_id": "User not found."})
        validated_data["sender"] = self.context["request"].user
        validated_data["receiver"] = receiver
        return super().create(validated_data)


class ConversationSerializer(serializers.Serializer):
    """Summary of a conversation with another user."""
    user = UserMiniSerializer()
    last_message = serializers.CharField()
    last_message_at = serializers.DateTimeField()
    unread_count = serializers.IntegerField()
