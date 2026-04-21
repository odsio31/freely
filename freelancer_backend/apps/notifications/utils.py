def create_notification(user, type, title, message, extra=None):
    """Helper used across all apps to create a notification."""
    from .models import Notification
    return Notification.objects.create(
        user=user,
        type=type,
        title=title,
        message=message,
        extra_data=extra or {},
    )
