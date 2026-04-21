from django.db.models import Sum, Count, Q
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from apps.users.permissions import IsAdmin
from apps.users.models import User
from apps.projects.models import Project
from apps.payments.models import Payment
from apps.users.serializers import UserSerializer
from apps.projects.serializers import ProjectSerializer
from apps.payments.serializers import PaymentSerializer
from apps.subscriptions.models import Subscription


@api_view(["GET"])
@permission_classes([IsAuthenticated, IsAdmin])
def admin_stats(request):
    total_users = User.objects.count()
    total_freelancers = User.objects.filter(role="freelancer").count()
    total_clients = User.objects.filter(role="client").count()
    active_projects = Project.objects.filter(status__in=["open", "in_progress"]).count()
    completed_projects = Project.objects.filter(status="completed").count()

    revenue_result = Payment.objects.filter(status="completed").aggregate(total=Sum("amount_dzd"))
    total_revenue = revenue_result["total"] or 0

    pending_payments = Payment.objects.filter(status="pending").count()
    active_subscriptions = Subscription.objects.filter(is_active=True).count()

    new_users_this_month = User.objects.filter(
        date_joined__month=__import__("datetime").date.today().month,
        date_joined__year=__import__("datetime").date.today().year,
    ).count()

    return Response({
        "total_users": total_users,
        "total_freelancers": total_freelancers,
        "total_clients": total_clients,
        "active_projects": active_projects,
        "completed_projects": completed_projects,
        "total_revenue_dzd": float(total_revenue),
        "total_revenue_display": f"{int(total_revenue):,} DZD",
        "pending_payments": pending_payments,
        "active_subscriptions": active_subscriptions,
        "new_users_this_month": new_users_this_month,
    })


@api_view(["GET"])
@permission_classes([IsAuthenticated, IsAdmin])
def admin_users(request):
    queryset = User.objects.all().select_related("freelancer_profile", "client_profile")

    role = request.query_params.get("role")
    search = request.query_params.get("search")
    is_active = request.query_params.get("is_active")

    if role:
        queryset = queryset.filter(role=role)
    if search:
        queryset = queryset.filter(
            Q(username__icontains=search) |
            Q(email__icontains=search) |
            Q(first_name__icontains=search) |
            Q(last_name__icontains=search)
        )
    if is_active is not None:
        queryset = queryset.filter(is_active=is_active.lower() == "true")

    from rest_framework.pagination import PageNumberPagination
    paginator = PageNumberPagination()
    paginator.page_size = 20
    page = paginator.paginate_queryset(queryset, request)
    serializer = UserSerializer(page, many=True, context={"request": request})
    return paginator.get_paginated_response(serializer.data)


@api_view(["GET"])
@permission_classes([IsAuthenticated, IsAdmin])
def admin_projects(request):
    queryset = Project.objects.all().select_related("client", "assigned_freelancer")

    status_filter = request.query_params.get("status")
    if status_filter:
        queryset = queryset.filter(status=status_filter)

    from rest_framework.pagination import PageNumberPagination
    paginator = PageNumberPagination()
    paginator.page_size = 20
    page = paginator.paginate_queryset(queryset, request)
    serializer = ProjectSerializer(page, many=True, context={"request": request})
    return paginator.get_paginated_response(serializer.data)


@api_view(["GET"])
@permission_classes([IsAuthenticated, IsAdmin])
def admin_payments(request):
    queryset = Payment.objects.all().select_related("client", "freelancer", "project")

    status_filter = request.query_params.get("status")
    if status_filter:
        queryset = queryset.filter(status=status_filter)

    from rest_framework.pagination import PageNumberPagination
    paginator = PageNumberPagination()
    paginator.page_size = 20
    page = paginator.paginate_queryset(queryset, request)
    serializer = PaymentSerializer(page, many=True, context={"request": request})
    return paginator.get_paginated_response(serializer.data)
