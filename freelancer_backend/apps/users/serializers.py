from rest_framework import serializers
from django.contrib.auth import authenticate
from .models import User, FreelancerProfile, ClientProfile, PortfolioProject


# ── Portfolio ─────────────────────────────────────────────────────────────────
class PortfolioProjectSerializer(serializers.ModelSerializer):
    class Meta:
        model = PortfolioProject
        fields = "__all__"
        read_only_fields = ["id", "created_at", "freelancer"]


# ── Profiles ──────────────────────────────────────────────────────────────────
class FreelancerProfileSerializer(serializers.ModelSerializer):
    portfolio_projects = PortfolioProjectSerializer(many=True, read_only=True)

    class Meta:
        model = FreelancerProfile
        fields = [
            "id", "skills", "hourly_rate", "availability",
            "rating", "total_reviews", "total_earnings",
            "title", "experience_years", "portfolio_projects",
        ]
        read_only_fields = ["rating", "total_reviews", "total_earnings"]


class ClientProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = ClientProfile
        fields = ["id", "company_name", "industry"]


# ── User ──────────────────────────────────────────────────────────────────────
class UserSerializer(serializers.ModelSerializer):
    freelancer_profile = FreelancerProfileSerializer(read_only=True)
    client_profile = ClientProfileSerializer(read_only=True)
    full_name = serializers.ReadOnlyField()
    avatar_url = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = [
            "id", "username", "email", "first_name", "last_name",
            "full_name", "role", "avatar", "avatar_url", "bio",
            "location", "phone", "website", "is_verified",
            "created_at", "freelancer_profile", "client_profile",
        ]
        read_only_fields = ["id", "created_at", "is_verified"]
        extra_kwargs = {"avatar": {"write_only": True}}

    def get_avatar_url(self, obj):
        if obj.avatar:
            request = self.context.get("request")
            return request.build_absolute_uri(obj.avatar.url) if request else obj.avatar.url
        return None


class UserMiniSerializer(serializers.ModelSerializer):
    """Lightweight serializer for nested use."""
    full_name = serializers.ReadOnlyField()
    avatar_url = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = ["id", "username", "full_name", "role", "avatar_url", "is_verified"]

    def get_avatar_url(self, obj):
        if obj.avatar:
            request = self.context.get("request")
            return request.build_absolute_uri(obj.avatar.url) if request else obj.avatar.url
        return None


# ── Auth ──────────────────────────────────────────────────────────────────────
class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=8)
    password2 = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ["username", "email", "first_name", "last_name", "password", "password2", "role"]

    def validate(self, data):
        if data["password"] != data.pop("password2"):
            raise serializers.ValidationError({"password2": "Passwords do not match."})
        return data

    def create(self, validated_data):
        role = validated_data.get("role", User.Role.CLIENT)
        user = User.objects.create_user(**validated_data)
        # Auto-create the appropriate profile
        if role == User.Role.FREELANCER:
            FreelancerProfile.objects.create(user=user)
        elif role == User.Role.CLIENT:
            ClientProfile.objects.create(user=user)
        return user


class LoginSerializer(serializers.Serializer):
    username = serializers.CharField()
    password = serializers.CharField(write_only=True)

    def validate(self, data):
        user = authenticate(username=data["username"], password=data["password"])
        if not user:
            raise serializers.ValidationError("Invalid credentials.")
        if not user.is_active:
            raise serializers.ValidationError("Account is disabled.")
        data["user"] = user
        return data


class UpdateProfileSerializer(serializers.ModelSerializer):
    freelancer_profile = FreelancerProfileSerializer(required=False)
    client_profile = ClientProfileSerializer(required=False)

    class Meta:
        model = User
        fields = [
            "first_name", "last_name", "bio", "location",
            "phone", "website", "avatar",
            "freelancer_profile", "client_profile",
        ]

    def update(self, instance, validated_data):
        fp_data = validated_data.pop("freelancer_profile", None)
        cp_data = validated_data.pop("client_profile", None)

        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        instance.save()

        if fp_data and hasattr(instance, "freelancer_profile"):
            fp = instance.freelancer_profile
            for attr, value in fp_data.items():
                setattr(fp, attr, value)
            fp.save()

        if cp_data and hasattr(instance, "client_profile"):
            cp = instance.client_profile
            for attr, value in cp_data.items():
                setattr(cp, attr, value)
            cp.save()

        return instance
