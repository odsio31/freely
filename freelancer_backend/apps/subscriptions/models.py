from django.db import models
from django.conf import settings


class SubscriptionPlan(models.Model):
    class PlanType(models.TextChoices):
        BASIC = "basic", "Basic"
        PRO = "pro", "Pro"
        ENTERPRISE = "enterprise", "Enterprise"

    plan_type = models.CharField(max_length=20, choices=PlanType.choices, unique=True)
    name = models.CharField(max_length=100)
    price_dzd = models.DecimalField(max_digits=10, decimal_places=2)
    description = models.TextField(blank=True, default="")
    features = models.JSONField(default=list)       # list of feature strings
    max_projects = models.PositiveIntegerField(default=5)
    max_applications = models.PositiveIntegerField(default=10)
    is_active = models.BooleanField(default=True)

    def __str__(self):
        return f"{self.name} – {self.price_dzd} DZD"


class Subscription(models.Model):
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="subscriptions"
    )
    plan = models.ForeignKey(SubscriptionPlan, on_delete=models.PROTECT, related_name="subscriptions")
    start_date = models.DateField(auto_now_add=True)
    end_date = models.DateField()
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return f"{self.user.username} – {self.plan.name}"

    @property
    def is_valid(self):
        from django.utils import timezone
        return self.is_active and self.end_date >= timezone.now().date()
