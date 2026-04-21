from rest_framework.permissions import BasePermission


class IsAdmin(BasePermission):
    """Allow access only to admin users."""
    def has_permission(self, request, view):
        return bool(request.user and request.user.is_authenticated and request.user.role == "admin")


class IsClient(BasePermission):
    """Allow access only to client users."""
    def has_permission(self, request, view):
        return bool(request.user and request.user.is_authenticated and request.user.role == "client")


class IsFreelancer(BasePermission):
    """Allow access only to freelancer users."""
    def has_permission(self, request, view):
        return bool(
            request.user and request.user.is_authenticated and request.user.role == "freelancer"
        )


class IsClientOrAdmin(BasePermission):
    def has_permission(self, request, view):
        return bool(
            request.user
            and request.user.is_authenticated
            and request.user.role in ("client", "admin")
        )


class IsOwnerOrAdmin(BasePermission):
    """Object-level: owner or admin."""
    def has_object_permission(self, request, view, obj):
        if request.user.role == "admin":
            return True
        owner = getattr(obj, "user", getattr(obj, "owner", None))
        return owner == request.user
