from rest_framework import serializers
from .models import Payment
from apps.users.serializers import UserMiniSerializer


class PaymentSerializer(serializers.ModelSerializer):
    client = UserMiniSerializer(read_only=True)
    freelancer = UserMiniSerializer(read_only=True)
    project_title = serializers.CharField(source="project.title", read_only=True)
    amount_display = serializers.SerializerMethodField()

    class Meta:
        model = Payment
        fields = [
            "id", "project", "project_title",
            "client", "freelancer",
            "amount_dzd", "amount_display",
            "status", "payment_method",
            "transaction_id", "notes",
            "created_at", "updated_at",
        ]
        read_only_fields = ["id", "client", "created_at", "updated_at"]

    def get_amount_display(self, obj):
        return f"{int(obj.amount_dzd):,} DZD"


class PaymentRequestSerializer(serializers.ModelSerializer):
    freelancer_id = serializers.IntegerField(write_only=True)

    class Meta:
        model = Payment
        fields = ["project", "freelancer_id", "amount_dzd", "payment_method", "notes"]

    def create(self, validated_data):
        from apps.users.models import User
        freelancer_id = validated_data.pop("freelancer_id")
        try:
            freelancer = User.objects.get(pk=freelancer_id, role="freelancer")
        except User.DoesNotExist:
            raise serializers.ValidationError({"freelancer_id": "Freelancer not found."})
        validated_data["client"] = self.context["request"].user
        validated_data["freelancer"] = freelancer
        return super().create(validated_data)


class PaymentStatusUpdateSerializer(serializers.Serializer):
    status = serializers.ChoiceField(choices=Payment.Status.choices)
    transaction_id = serializers.CharField(required=False, allow_blank=True)
    notes = serializers.CharField(required=False, allow_blank=True)
