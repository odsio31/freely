from django.urls import path
from apps.users.views.auth_views import register, login, logout, token_refresh, me

urlpatterns = [
    path("register/", register, name="auth-register"),
    path("login/", login, name="auth-login"),
    path("logout/", logout, name="auth-logout"),
    path("refresh/", token_refresh, name="auth-refresh"),
    path("me/", me, name="auth-me"),
]
