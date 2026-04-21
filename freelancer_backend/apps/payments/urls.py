from django.urls import path
from .views import PaymentListView, request_payment, update_payment_status

urlpatterns = [
    path("", PaymentListView.as_view(), name="payment-list"),
    path("request/", request_payment, name="payment-request"),
    path("<int:pk>/status/", update_payment_status, name="payment-status-update"),
]
