from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):
    class Role(models.TextChoices):
        CLIENT = "client", "Client"
        FREELANCER = "freelancer", "Freelancer"
        ADMIN = "admin", "Admin"

    role = models.CharField(max_length=20, choices=Role.choices, default=Role.CLIENT)
    avatar = models.ImageField(upload_to="avatars/", null=True, blank=True)
    bio = models.TextField(blank=True, default="")
    location = models.CharField(max_length=150, blank=True, default="")
    phone = models.CharField(max_length=30, blank=True, default="")
    website = models.URLField(blank=True, default="")
    is_verified = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-date_joined"]

    def __str__(self):
        return f"{self.username} ({self.role})"

    @property
    def full_name(self):
        return f"{self.first_name} {self.last_name}".strip() or self.username


class FreelancerProfile(models.Model):
    class Availability(models.TextChoices):
        AVAILABLE = "available", "Available"
        BUSY = "busy", "Busy"
        NOT_AVAILABLE = "not_available", "Not Available"

    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name="freelancer_profile")
    skills = models.JSONField(default=list)
    hourly_rate = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    availability = models.CharField(
        max_length=20, choices=Availability.choices, default=Availability.AVAILABLE
    )
    rating = models.DecimalField(max_digits=3, decimal_places=2, default=0)
    total_reviews = models.PositiveIntegerField(default=0)
    total_earnings = models.DecimalField(max_digits=14, decimal_places=2, default=0)
    title = models.CharField(max_length=200, blank=True, default="")
    experience_years = models.PositiveSmallIntegerField(default=0)

    def __str__(self):
        return f"FreelancerProfile({self.user.username})"

    def update_rating(self):
        from apps.reviews.models import Review
        reviews = Review.objects.filter(reviewed_user=self.user)
        count = reviews.count()
        if count:
            avg = sum(r.rating for r in reviews) / count
            self.rating = round(avg, 2)
        else:
            self.rating = 0
        self.total_reviews = count
        self.save(update_fields=["rating", "total_reviews"])


class ClientProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name="client_profile")
    company_name = models.CharField(max_length=200, blank=True, default="")
    industry = models.CharField(max_length=100, blank=True, default="")

    def __str__(self):
        return f"ClientProfile({self.user.username})"


class PortfolioProject(models.Model):
    freelancer = models.ForeignKey(
        FreelancerProfile, on_delete=models.CASCADE, related_name="portfolio_projects"
    )
    title = models.CharField(max_length=200)
    description = models.TextField(blank=True, default="")
    image_url = models.URLField(blank=True, default="")
    project_url = models.URLField(blank=True, default="")
    technologies = models.JSONField(default=list)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return self.title
