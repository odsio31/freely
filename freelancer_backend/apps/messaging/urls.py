from django.urls import path
from .views import conversations_list, send_message, conversation_with_user, mark_message_read

urlpatterns = [
    path("", conversations_list, name="conversations-list"),
    path("send/", send_message, name="message-send"),
    path("<int:user_id>/", conversation_with_user, name="conversation-detail"),
    path("msg/<int:pk>/read/", mark_message_read, name="message-read"),
]
