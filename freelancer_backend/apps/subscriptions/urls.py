from django.urls import path
from .views import plans_list, subscribe, my_subscription

urlpatterns = [
    path("plans/", plans_list, name="subscription-plans"),
    path("subscribe/", subscribe, name="subscription-subscribe"),
    path("my/", my_subscription, name="subscription-my"),
]
