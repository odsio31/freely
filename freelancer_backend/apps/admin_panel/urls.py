from django.urls import path
from .views import admin_stats, admin_users, admin_projects, admin_payments

urlpatterns = [
    path("stats/", admin_stats, name="admin-stats"),
    path("users/", admin_users, name="admin-users"),
    path("projects/", admin_projects, name="admin-projects"),
    path("payments/", admin_payments, name="admin-payments"),
]
