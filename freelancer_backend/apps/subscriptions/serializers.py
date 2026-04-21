from rest_framework import serializers
from django.utils import timezone
from datetime import timedelta
from .models import SubscriptionPlan, Subscription


class SubscriptionPlanSerializer(serializers.ModelSerializer):
    class Meta:
        model = SubscriptionPlan
        fields = [
            "id", "plan_type", "name", "price_dzd",
            "description", "features", "max_projects",
            "max_applications", "is_active",
        ]


class SubscriptionSerializer(serializers.ModelSerializer):
    plan = SubscriptionPlanSerializer(read_only=True)
    is_valid = serializers.ReadOnlyField()

    class Meta:
        model = Subscription
        fields = ["id", "plan", "start_date", "end_date", "is_active", "is_valid", "created_at"]
        read_only_fields = fields


class SubscribeSerializer(serializers.Serializer):
    plan_type = serializers.ChoiceField(choices=SubscriptionPlan.PlanType.choices)
    duration_months = serializers.IntegerField(min_value=1, max_value=12, default=1)

    def create(self, validated_data):
        user = self.context["request"].user
        plan = SubscriptionPlan.objects.get(plan_type=validated_data["plan_type"])
        months = validated_data["duration_months"]
        end_date = timezone.now().date() + timedelta(days=30 * months)

        # Deactivate old subscriptions
        Subscription.objects.filter(user=user, is_active=True).update(is_active=False)

        return Subscription.objects.create(user=user, plan=plan, end_date=end_date)
