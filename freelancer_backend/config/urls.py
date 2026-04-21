from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [
    path("django-admin/", admin.site.urls),
    path("api/auth/", include("apps.users.urls.auth_urls")),
    path("api/users/", include("apps.users.urls.user_urls")),
    path("api/freelancers/", include("apps.users.urls.freelancer_urls")),
    path("api/projects/", include("apps.projects.urls")),
    path("api/deliverables/", include("apps.deliverables.urls")),
    path("api/messages/", include("apps.messaging.urls")),
    path("api/notifications/", include("apps.notifications.urls")),
    path("api/subscriptions/", include("apps.subscriptions.urls")),
    path("api/reviews/", include("apps.reviews.urls")),
    path("api/payments/", include("apps.payments.urls")),
    path("api/admin/", include("apps.admin_panel.urls")),
] + static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
