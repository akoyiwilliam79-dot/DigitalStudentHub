from django.db import models
from django.contrib.auth.models import User


# ================= STUDENT PROFILE =================

class StudentProfile(models.Model):

    ROLE_CHOICES = (
        ("student", "Student"),
        ("class_rep", "Class Representative"),
    )

    user = models.OneToOneField(
        User,
        on_delete=models.CASCADE,
        related_name="student_profile",
        null=True,
        blank=True
    )

    full_name = models.CharField(
        max_length=150,
        default="Student"
    )

    email = models.EmailField(
        blank=True
    )

    role = models.CharField(
        max_length=20,
        choices=ROLE_CHOICES,
        default="student"
    )

    phone = models.CharField(
        max_length=20,
        blank=True
    )

    location = models.CharField(
        max_length=100,
        blank=True
    )

    university = models.CharField(
        max_length=200,
        default="Egerton University"
    )

    programme = models.CharField(
        max_length=200,
        default="Applied Computer Science"
    )

    registration_number = models.CharField(
        max_length=100,
        blank=True
    )

    year_of_study = models.CharField(
        max_length=50,
        default="First Year"
    )

    semester = models.CharField(
        max_length=100,
        default="Semester 1"
    )

    account_status = models.CharField(
        max_length=50,
        default="Active"
    )

    security_status = models.CharField(
        max_length=50,
        default="Protected"
    )

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    updated_at = models.DateTimeField(
        auto_now=True
    )

    def __str__(self):
        return f"{self.full_name} - {self.role}"


# ================= ANNOUNCEMENT =================

class Announcement(models.Model):

    title = models.CharField(
        max_length=200
    )

    message = models.TextField()

    category = models.CharField(
        max_length=50,
        default="General"
    )

    is_important = models.BooleanField(
        default=False
    )

    author = models.CharField(
        max_length=150,
        default="Class Representative"
    )

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    is_active = models.BooleanField(
        default=True
    )

    def __str__(self):
        return self.title


# ================= ASSIGNMENT =================

class Assignment(models.Model):

    title = models.CharField(
        max_length=200
    )

    description = models.TextField(
        blank=True
    )

    unit = models.CharField(
        max_length=150
    )

    lecturer = models.CharField(
        max_length=150,
        blank=True
    )

    due_date = models.DateTimeField()

    attachment = models.FileField(
        upload_to="assignments/",
        blank=True,
        null=True
    )

    status = models.CharField(
        max_length=50,
        default="Pending"
    )

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    def __str__(self):
        return self.title


# ================= TIMETABLE =================

class Timetable(models.Model):

    title = models.CharField(
        max_length=200,
        default="Class Timetable"
    )

    image = models.ImageField(
        upload_to="timetables/",
        blank=True,
        null=True
    )

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    updated_at = models.DateTimeField(
        auto_now=True
    )

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return self.title

# ================= NOTIFICATION =================

class Notification(models.Model):

    title = models.CharField(
        max_length=200
    )

    message = models.TextField()

    notification_type = models.CharField(
        max_length=50,
        default="General"
    )

    is_read = models.BooleanField(
        default=False
    )

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    def __str__(self):
        return self.title