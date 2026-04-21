from django.contrib import admin
from .models import Payment


@admin.register(Payment)
class PaymentAdmin(admin.ModelAdmin):
    list_display = ["project", "client", "freelancer", "amount_dzd", "status", "payment_method", "created_at"]
    list_filter = ["status", "payment_method"]
    search_fields = ["client__username", "freelancer__username", "project__title", "transaction_id"]
    list_editable = ["status"]
