#!/usr/bin/env python
"""
Freely Platform – Database Seeder
Run with: python seed_db.py
Must be run from the freelancer_backend/ directory with venv active.
"""
import os
import sys
import django
from datetime import date, timedelta

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "config.settings.development")
sys.path.insert(0, os.path.dirname(__file__))
django.setup()

# ── Imports after django.setup() ──────────────────────────────────────────────
from apps.users.models import User, FreelancerProfile, ClientProfile, PortfolioProject
from apps.projects.models import Project, ProjectApplication
from apps.deliverables.models import Deliverable
from apps.messaging.models import Message
from apps.notifications.models import Notification
from apps.subscriptions.models import SubscriptionPlan, Subscription
from apps.reviews.models import Review
from apps.payments.models import Payment


def clear_data():
    print("🗑  Clearing existing seed data...")
    Payment.objects.all().delete()
    Review.objects.all().delete()
    Deliverable.objects.all().delete()
    ProjectApplication.objects.all().delete()
    Project.objects.all().delete()
    Message.objects.all().delete()
    Notification.objects.all().delete()
    Subscription.objects.all().delete()
    SubscriptionPlan.objects.all().delete()
    PortfolioProject.objects.all().delete()
    User.objects.filter(is_superuser=False).delete()
    print("   Done.\n")


def create_plans():
    print("📦  Creating subscription plans...")
    plans = [
        SubscriptionPlan.objects.create(
            plan_type="basic",
            name="Basic",
            price_dzd=1500,
            description="Perfect for freelancers just starting out.",
            features=[
                "Up to 5 active bids",
                "Basic profile listing",
                "Standard support",
                "Access to public projects",
            ],
            max_projects=5,
            max_applications=5,
        ),
        SubscriptionPlan.objects.create(
            plan_type="pro",
            name="Pro",
            price_dzd=3500,
            description="For serious freelancers who want more visibility.",
            features=[
                "Up to 20 active bids",
                "Featured profile listing",
                "Priority support",
                "Access to all projects",
                "Portfolio showcase",
                "Skills badge",
            ],
            max_projects=20,
            max_applications=20,
        ),
        SubscriptionPlan.objects.create(
            plan_type="enterprise",
            name="Enterprise",
            price_dzd=7000,
            description="Unlimited power for top-tier professionals.",
            features=[
                "Unlimited bids",
                "Top-featured listing",
                "Dedicated account manager",
                "Analytics dashboard",
                "Custom portfolio page",
                "Verified badge",
                "Early access to projects",
            ],
            max_projects=999,
            max_applications=999,
        ),
    ]
    print(f"   Created {len(plans)} plans.\n")
    return plans


def create_users():
    print("👤  Creating users...")

    # Admin
    admin = User.objects.create_superuser(
        username="admin",
        email="admin@freely.dz",
        password="admin1234",
        first_name="Admin",
        last_name="Freely",
        role="admin",
    )

    # ── Clients ───────────────────────────────────────────────────────────────
    clients_data = [
        dict(username="amira_client", email="amira@example.dz",
             first_name="Amira", last_name="Boumediene",
             company_name="Boumediene Tech SARL", industry="Technology"),
        dict(username="karim_client", email="karim@example.dz",
             first_name="Karim", last_name="Mansouri",
             company_name="Mansouri Digital", industry="Marketing"),
        dict(username="nadia_client", email="nadia@example.dz",
             first_name="Nadia", last_name="Cherif",
             company_name="CherifStore", industry="E-commerce"),
    ]
    clients = []
    for d in clients_data:
        company = d.pop("company_name")
        industry = d.pop("industry")
        u = User.objects.create_user(password="password123", role="client", is_verified=True, **d)
        ClientProfile.objects.create(user=u, company_name=company, industry=industry)
        clients.append(u)

    # ── Freelancers ───────────────────────────────────────────────────────────
    freelancers_data = [
        dict(
            username="yacine_dev", email="yacine@example.dz",
            first_name="Yacine", last_name="Hadj",
            title="Full Stack Developer",
            skills=["React", "Django", "PostgreSQL", "Docker"],
            hourly_rate=2500, experience_years=4,
            bio="Passionate developer from Algiers with 4+ years building scalable web apps.",
        ),
        dict(
            username="sara_design", email="sara@example.dz",
            first_name="Sara", last_name="Benali",
            title="UI/UX Designer",
            skills=["Figma", "Adobe XD", "Tailwind CSS", "Illustrator"],
            hourly_rate=2000, experience_years=3,
            bio="Creative designer focused on beautiful, user-friendly interfaces.",
        ),
        dict(
            username="omar_mobile", email="omar@example.dz",
            first_name="Omar", last_name="Khelif",
            title="Mobile Developer",
            skills=["React Native", "Flutter", "Firebase", "Swift"],
            hourly_rate=3000, experience_years=5,
            bio="Mobile specialist with published apps on both stores.",
        ),
        dict(
            username="lina_data", email="lina@example.dz",
            first_name="Lina", last_name="Meziane",
            title="Data Scientist",
            skills=["Python", "Machine Learning", "TensorFlow", "Pandas", "SQL"],
            hourly_rate=3500, experience_years=3,
            bio="Data scientist helping Algerian businesses make smarter decisions.",
        ),
        dict(
            username="riad_marketing", email="riad@example.dz",
            first_name="Riad", last_name="Boukhari",
            title="Digital Marketing Expert",
            skills=["SEO", "Google Ads", "Facebook Ads", "Content Marketing"],
            hourly_rate=1800, experience_years=6,
            bio="Helping DZ brands grow their online presence since 2018.",
        ),
    ]
    freelancers = []
    for d in freelancers_data:
        title = d.pop("title")
        skills = d.pop("skills")
        hourly_rate = d.pop("hourly_rate")
        experience_years = d.pop("experience_years")
        u = User.objects.create_user(password="password123", role="freelancer", is_verified=True, **d)
        fp = FreelancerProfile.objects.create(
            user=u, title=title, skills=skills,
            hourly_rate=hourly_rate, experience_years=experience_years,
        )
        freelancers.append(u)

    print(f"   Created admin + {len(clients)} clients + {len(freelancers)} freelancers.\n")
    return admin, clients, freelancers


def create_portfolio(freelancers):
    print("🖼  Creating portfolio projects...")
    portfolios = [
        # Yacine
        [
            dict(title="Freely Clone", description="Full-stack freelancer marketplace built with Django + React.",
                 technologies=["Django", "React", "PostgreSQL"], project_url="https://github.com/yacine/freely"),
            dict(title="E-commerce DZ", description="Algerian e-commerce platform with Baridimob integration.",
                 technologies=["Next.js", "Django REST", "Redis"]),
        ],
        # Sara
        [
            dict(title="BankDZ App Redesign", description="Complete UI overhaul for a mobile banking app.",
                 technologies=["Figma", "Adobe XD"]),
            dict(title="Freelancer Dashboard UI", description="Clean admin dashboard design system.",
                 technologies=["Figma", "Tailwind"]),
        ],
        # Omar
        [
            dict(title="DeliveryDZ App", description="Food delivery app for the Algerian market.",
                 technologies=["React Native", "Firebase"]),
        ],
        # Lina
        [
            dict(title="Price Prediction DZ", description="ML model predicting real estate prices in Algeria.",
                 technologies=["Python", "Scikit-learn", "Streamlit"]),
        ],
        # Riad
        [
            dict(title="SME Growth Campaign", description="Google & Facebook campaign achieving 300% ROI.",
                 technologies=["Google Ads", "Meta Ads"]),
        ],
    ]
    for freelancer, items in zip(freelancers, portfolios):
        fp = freelancer.freelancer_profile
        for item in items:
            PortfolioProject.objects.create(freelancer=fp, **item)
    print("   Done.\n")


def create_projects(clients, freelancers):
    print("📋  Creating projects...")
    today = date.today()

    projects_data = [
        dict(
            client=clients[0], title="Build a SaaS Dashboard with React",
            description="We need a modern admin dashboard for our SaaS product. Must include charts, user management, and real-time notifications. Tailwind CSS preferred.",
            category="web_development", budget_min=80000, budget_max=150000,
            deadline=today + timedelta(days=30),
            required_skills=["React", "Tailwind CSS", "REST API"],
            status="open",
        ),
        dict(
            client=clients[0], title="Django REST API for Mobile App",
            description="Build a complete REST API backend for our mobile application. JWT auth, PostgreSQL, and Redis caching required.",
            category="web_development", budget_min=100000, budget_max=200000,
            deadline=today + timedelta(days=45),
            required_skills=["Django", "PostgreSQL", "Redis", "Docker"],
            status="in_progress", assigned_freelancer=freelancers[0],
        ),
        dict(
            client=clients[1], title="UI/UX Redesign for Mobile Banking App",
            description="Complete redesign of our banking app UI. Must follow CBE guidelines and modern Algerian UX patterns. Figma deliverables expected.",
            category="design", budget_min=60000, budget_max=120000,
            deadline=today + timedelta(days=20),
            required_skills=["Figma", "UI/UX", "Mobile Design"],
            status="in_progress", assigned_freelancer=freelancers[1],
        ),
        dict(
            client=clients[1], title="Social Media Marketing Campaign",
            description="3-month social media campaign targeting Algerian youth (18-35). Facebook, Instagram, and TikTok. Monthly reports required.",
            category="marketing", budget_min=50000, budget_max=80000,
            deadline=today + timedelta(days=90),
            required_skills=["Social Media", "Content Creation", "Facebook Ads"],
            status="open",
        ),
        dict(
            client=clients[2], title="React Native Shopping App",
            description="Build a full e-commerce mobile app for Android & iOS. Integration with Baridimob and CIB payment gateways. Arabic + French support.",
            category="mobile_development", budget_min=200000, budget_max=350000,
            deadline=today + timedelta(days=60),
            required_skills=["React Native", "Firebase", "Payment Integration"],
            status="open",
        ),
        dict(
            client=clients[2], title="Data Analysis & Sales Dashboard",
            description="Analyze 3 years of sales data and build interactive dashboards. Python + Power BI or Streamlit. Monthly automated reports.",
            category="data_science", budget_min=70000, budget_max=130000,
            deadline=today + timedelta(days=25),
            required_skills=["Python", "Pandas", "Data Visualization", "SQL"],
            status="in_progress", assigned_freelancer=freelancers[3],
        ),
        dict(
            client=clients[0], title="Logo & Brand Identity Design",
            description="Create a complete brand identity for our tech startup: logo, colors, fonts, business cards, and brand guidelines PDF.",
            category="design", budget_min=30000, budget_max=60000,
            deadline=today + timedelta(days=15),
            required_skills=["Adobe Illustrator", "Branding", "Logo Design"],
            status="completed", assigned_freelancer=freelancers[1],
        ),
        dict(
            client=clients[1], title="Flutter Cross-Platform App",
            description="Port our existing React Native app to Flutter for better performance. Maintain all existing features and add offline support.",
            category="mobile_development", budget_min=150000, budget_max=250000,
            deadline=today + timedelta(days=50),
            required_skills=["Flutter", "Dart", "Firebase"],
            status="open",
        ),
        dict(
            client=clients[2], title="SEO Audit & Optimization",
            description="Full technical SEO audit of our e-commerce website (2000+ pages). Deliver actionable report and implement top 20 fixes.",
            category="marketing", budget_min=25000, budget_max=45000,
            deadline=today + timedelta(days=10),
            required_skills=["SEO", "Google Search Console", "Technical SEO"],
            status="open",
        ),
        dict(
            client=clients[0], title="Machine Learning Price Predictor",
            description="Build an ML model to predict freelancer hourly rates based on skills, experience, and location data. Deploy as REST API.",
            category="data_science", budget_min=120000, budget_max=200000,
            deadline=today + timedelta(days=40),
            required_skills=["Python", "Machine Learning", "FastAPI", "Docker"],
            status="open",
        ),
    ]

    projects = []
    for d in projects_data:
        p = Project.objects.create(**d)
        projects.append(p)

    print(f"   Created {len(projects)} projects.\n")
    return projects


def create_applications(projects, freelancers):
    print("📝  Creating applications...")
    apps = [
        dict(project=projects[0], freelancer=freelancers[0],
             cover_letter="I have extensive React experience and have built 10+ dashboards. I can deliver in 3 weeks.",
             proposed_rate=120000, status="pending"),
        dict(project=projects[0], freelancer=freelancers[1],
             cover_letter="I can handle the UI/UX and frontend implementation using React + Tailwind. Portfolio attached.",
             proposed_rate=95000, status="pending"),
        dict(project=projects[4], freelancer=freelancers[2],
             cover_letter="React Native is my main stack. I have experience with Baridimob integration specifically.",
             proposed_rate=280000, status="pending"),
        dict(project=projects[7], freelancer=freelancers[2],
             cover_letter="I can port this to Flutter in 6 weeks. I have done similar migrations before.",
             proposed_rate=200000, status="pending"),
        dict(project=projects[3], freelancer=freelancers[4],
             cover_letter="6 years of Algerian market experience. I know your target audience well.",
             proposed_rate=70000, status="pending"),
        dict(project=projects[8], freelancer=freelancers[4],
             cover_letter="I have done technical SEO for 50+ Algerian e-commerce sites. I'll deliver real ROI.",
             proposed_rate=38000, status="pending"),
    ]
    created = []
    for d in apps:
        a = ProjectApplication.objects.create(**d)
        created.append(a)
    print(f"   Created {len(created)} applications.\n")
    return created


def create_deliverables(projects, freelancers):
    print("📦  Creating deliverables...")
    deliverables = [
        dict(
            project=projects[1], freelancer=freelancers[0],
            title="API Documentation v1.0",
            description="Complete Swagger/OpenAPI documentation for all endpoints.",
            file_url="https://docs.example.com/api-v1",
            status="approved",
            reviewer_notes="Excellent documentation. Clear and complete.",
        ),
        dict(
            project=projects[1], freelancer=freelancers[0],
            title="Backend Source Code – Sprint 1",
            description="Authentication, user management, and project CRUD endpoints.",
            file_url="https://github.com/example/backend-sprint1",
            status="under_review",
        ),
        dict(
            project=projects[2], freelancer=freelancers[1],
            title="Wireframes – All Screens",
            description="Low-fidelity wireframes for all 24 app screens.",
            file_url="https://figma.com/file/wireframes",
            status="approved",
            reviewer_notes="Great work! Moving to high-fidelity.",
        ),
        dict(
            project=projects[2], freelancer=freelancers[1],
            title="High-Fidelity Mockups",
            description="Final UI mockups with Arabic & French layouts.",
            file_url="https://figma.com/file/hifi-mockups",
            status="revision_requested",
            reviewer_notes="Please adjust the color scheme to match our brand guide (page 3).",
        ),
        dict(
            project=projects[5], freelancer=freelancers[3],
            title="Exploratory Data Analysis Report",
            description="Full EDA with visualizations. Includes seasonality trends and top SKUs.",
            file_url="https://drive.google.com/eda-report",
            status="approved",
        ),
        dict(
            project=projects[6], freelancer=freelancers[1],
            title="Final Logo Package",
            description="SVG, PNG, and PDF exports in all required sizes and variations.",
            file_url="https://drive.google.com/logo-package",
            status="approved",
            reviewer_notes="Perfect. Exactly what we needed!",
        ),
    ]
    created = []
    for d in deliverables:
        deliv = Deliverable.objects.create(**d)
        created.append(deliv)
    print(f"   Created {len(created)} deliverables.\n")


def create_messages(clients, freelancers):
    print("💬  Creating messages...")
    conversations = [
        # Client 0 ↔ Freelancer 0
        (clients[0], freelancers[0], "Hi Yacine! I saw your application. Can we discuss the project details?"),
        (freelancers[0], clients[0], "Hello! Of course, I'm available. What would you like to know?"),
        (clients[0], freelancers[0], "We need the API ready in 3 weeks. Is that feasible?"),
        (freelancers[0], clients[0], "Absolutely! I can start Monday and deliver on time. I've built similar systems before."),
        (clients[0], freelancers[0], "Great! I'll send you access to our staging server today."),

        # Client 1 ↔ Freelancer 1
        (clients[1], freelancers[1], "Sara, your portfolio is impressive. Are you available to start next week?"),
        (freelancers[1], clients[1], "Yes! I'm fully available. I've already started thinking about the design approach."),
        (clients[1], freelancers[1], "Wonderful. We'll have a kickoff call Monday at 10am?"),
        (freelancers[1], clients[1], "Monday 10am works perfectly. I'll prepare some initial concepts to share."),

        # Client 2 ↔ Freelancer 3
        (clients[2], freelancers[3], "Lina, I need the first analysis report by end of month."),
        (freelancers[3], clients[2], "Understood. I'm currently processing the data. Any specific KPIs you want highlighted?"),
        (clients[2], freelancers[3], "Focus on monthly revenue trends and top 10 products by margin."),
        (freelancers[3], clients[2], "Perfect. I'll include a forecasting section as well at no extra charge."),
    ]
    for sender, receiver, content in conversations:
        Message.objects.create(sender=sender, receiver=receiver, content=content)
    print(f"   Created {len(conversations)} messages.\n")


def create_subscriptions(plans, freelancers):
    print("💳  Creating subscriptions...")
    plan_map = {p.plan_type: p for p in plans}
    subscriptions = [
        (freelancers[0], "pro"),
        (freelancers[1], "basic"),
        (freelancers[2], "enterprise"),
        (freelancers[3], "pro"),
        (freelancers[4], "basic"),
    ]
    for freelancer, plan_type in subscriptions:
        Subscription.objects.create(
            user=freelancer,
            plan=plan_map[plan_type],
            end_date=date.today() + timedelta(days=30),
            is_active=True,
        )
    print(f"   Created {len(subscriptions)} subscriptions.\n")


def create_reviews(clients, freelancers, projects):
    print("⭐  Creating reviews...")
    reviews_data = [
        dict(
            reviewer=clients[0], reviewed_user=freelancers[1],
            project=projects[6], rating=5,
            comment="Sara delivered an outstanding logo package. Extremely professional and responsive. Will hire again!",
        ),
        dict(
            reviewer=clients[0], reviewed_user=freelancers[0],
            project=projects[1], rating=4,
            comment="Yacine is a skilled developer. Delivered on time and the API is well-documented. Minor bugs fixed quickly.",
        ),
        dict(
            reviewer=clients[2], reviewed_user=freelancers[3],
            project=projects[5], rating=5,
            comment="Lina is exceptional. Her data analysis uncovered insights we had missed for years. Highly recommended.",
        ),
        dict(
            reviewer=freelancers[1], reviewed_user=clients[0],
            project=projects[6], rating=5,
            comment="Amira is a great client. Clear brief, prompt feedback, and fair payment. Would work with her again.",
        ),
        dict(
            reviewer=freelancers[0], reviewed_user=clients[0],
            project=projects[1], rating=4,
            comment="Good communication and clear requirements. Payments on time.",
        ),
    ]
    for d in reviews_data:
        Review.objects.create(**d)
    # Update ratings
    for freelancer in freelancers:
        fp = getattr(freelancer, "freelancer_profile", None)
        if fp:
            fp.update_rating()
    print(f"   Created {len(reviews_data)} reviews.\n")


def create_payments(clients, freelancers, projects):
    print("💰  Creating payments...")
    payments_data = [
        dict(
            project=projects[6], client=clients[0], freelancer=freelancers[1],
            amount_dzd=55000, status="completed",
            payment_method="bank_transfer", transaction_id="CCP-2024-001234",
        ),
        dict(
            project=projects[1], client=clients[0], freelancer=freelancers[0],
            amount_dzd=50000, status="completed",
            payment_method="dahabiya", transaction_id="DAH-2024-005678",
            notes="First milestone payment – authentication + user module.",
        ),
        dict(
            project=projects[1], client=clients[0], freelancer=freelancers[0],
            amount_dzd=70000, status="pending",
            payment_method="bank_transfer",
            notes="Second milestone payment – pending delivery approval.",
        ),
        dict(
            project=projects[2], client=clients[1], freelancer=freelancers[1],
            amount_dzd=45000, status="completed",
            payment_method="bank_transfer", transaction_id="CCP-2024-002222",
            notes="Wireframes milestone.",
        ),
        dict(
            project=projects[5], client=clients[2], freelancer=freelancers[3],
            amount_dzd=60000, status="completed",
            payment_method="cash", transaction_id="CASH-2024-0001",
        ),
    ]
    for d in payments_data:
        payment = Payment.objects.create(**d)
        if payment.status == "completed":
            fp = getattr(payment.freelancer, "freelancer_profile", None)
            if fp:
                fp.total_earnings += payment.amount_dzd
                fp.save(update_fields=["total_earnings"])
    print(f"   Created {len(payments_data)} payments.\n")


def create_notifications(clients, freelancers):
    print("🔔  Creating notifications...")
    notifs = [
        dict(user=freelancers[0], type="application_accepted", title="Application accepted! 🎉",
             message="Your application for 'Django REST API for Mobile App' was accepted.",
             extra_data={"project_id": 2}),
        dict(user=freelancers[1], type="application_accepted", title="Application accepted! 🎉",
             message="Your application for 'UI/UX Redesign for Mobile Banking App' was accepted.",
             extra_data={"project_id": 3}),
        dict(user=clients[0], type="application", title="New application received",
             message="Yacine Hadj applied to your project: Build a SaaS Dashboard with React.",
             extra_data={"project_id": 1}),
        dict(user=clients[0], type="deliverable_submitted", title="New deliverable submitted",
             message="Yacine submitted: Backend Source Code – Sprint 1",
             extra_data={"project_id": 2, "deliverable_id": 2}),
        dict(user=freelancers[1], type="deliverable_revision", title="Revision requested",
             message="A revision was requested for 'High-Fidelity Mockups'.",
             extra_data={"deliverable_id": 4}),
        dict(user=freelancers[0], type="payment_completed", title="Payment received ✅",
             message="You received 50,000 DZD for 'Django REST API for Mobile App'.",
             extra_data={"payment_id": 2}),
        dict(user=freelancers[3], type="new_message", title="New message from Nadia Cherif",
             message="Lina, I need the first analysis report by end of month.",
             extra_data={"sender_id": clients[2].id}),
    ]
    for d in notifs:
        Notification.objects.create(**d)
    print(f"   Created {len(notifs)} notifications.\n")


def print_summary(clients, freelancers):
    print("=" * 60)
    print("✅  SEED COMPLETE – Login credentials")
    print("=" * 60)
    print("\n👑 Admin:")
    print("   username: admin  |  password: admin1234")
    print(f"   Django admin: http://localhost:8000/django-admin/\n")
    print("👤 Clients:")
    for c in clients:
        print(f"   {c.username}  |  password: password123")
    print("\n💼 Freelancers:")
    for f in freelancers:
        fp = f.freelancer_profile
        print(f"   {f.username}  |  password: password123  |  {fp.title}")
    print("\n🌐 API base: http://localhost:8000/api/")
    print("=" * 60)


if __name__ == "__main__":
    print("\n🌱  Freely Platform – Database Seeder\n" + "=" * 60 + "\n")
    clear_data()
    plans = create_plans()
    admin, clients, freelancers = create_users()
    create_portfolio(freelancers)
    projects = create_projects(clients, freelancers)
    create_applications(projects, freelancers)
    create_deliverables(projects, freelancers)
    create_messages(clients, freelancers)
    create_subscriptions(plans, freelancers)
    create_reviews(clients, freelancers, projects)
    create_payments(clients, freelancers, projects)
    create_notifications(clients, freelancers)
    print_summary(clients, freelancers)
