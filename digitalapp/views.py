from django.shortcuts import render, redirect, get_object_or_404

from .models import *

from django.contrib.auth import authenticate, login, logout
from django.contrib import messages
from django.contrib.auth.decorators import login_required
from django.contrib.auth.models import User

from django.contrib.auth.decorators import login_required
from django.shortcuts import redirect
from django.contrib import messages

from django.contrib.auth.decorators import login_required
from django.contrib import messages
from functools import wraps
from django.conf import settings
from .forms import *
def class_rep_required(view_func):

    def wrapper(request, *args, **kwargs):

        if not request.user.is_authenticated:
            return redirect("login")

        try:

            if request.user.student_profile.role != "class_rep":

                messages.error(
                    request,
                    "You do not have permission to access this page."
                )

                return redirect("home")

        except StudentProfile.DoesNotExist:

            return redirect("home")

        return view_func(
            request,
            *args,
            **kwargs
        )

    return wrapper
# ================= REGISTER =================

def register_view(request):

    # Don't allow an already logged-in user to register again
    if request.user.is_authenticated:
        return redirect("home")

    if request.method == "POST":

        # Get form data
        full_name = request.POST.get("full_name", "").strip()
        username = request.POST.get("username", "").strip()
        email = request.POST.get("email", "").strip().lower()
        password = request.POST.get("password", "")
        confirm_password = request.POST.get("confirm_password", "")
        class_rep_code = request.POST.get("class_rep_code", "").strip()

        # ==========================================
        # REQUIRED FIELDS
        # ==========================================

        if not full_name or not username or not email or not password:

            messages.error(
                request,
                "Please fill in all required fields."
            )

            return render(
                request,
                "register.html"
            )

        # ==========================================
        # PASSWORD CHECK
        # ==========================================

        if password != confirm_password:

            messages.error(
                request,
                "Passwords do not match."
            )

            return render(
                request,
                "register.html"
            )

        # ==========================================
        # PASSWORD LENGTH
        # ==========================================

        if len(password) < 8:

            messages.error(
                request,
                "Password must be at least 8 characters long."
            )

            return render(
                request,
                "register.html"
            )

        # ==========================================
        # USERNAME CHECK
        # ==========================================

        if User.objects.filter(
            username__iexact=username
        ).exists():

            messages.error(
                request,
                "This username is already taken."
            )

            return render(
                request,
                "register.html"
            )

        # ==========================================
        # EMAIL CHECK
        # ==========================================

        if User.objects.filter(
            email__iexact=email
        ).exists():

            messages.error(
                request,
                "An account with this email already exists."
            )

            return render(
                request,
                "register.html"
            )

        # ==========================================
        # DETERMINE ROLE
        # ==========================================

        role = "student"

        if (
            class_rep_code
            and class_rep_code == settings.CLASS_REP_ACCESS_CODE
        ):
            role = "class_rep"

        # ==========================================
        # CREATE DJANGO USER
        # ==========================================

        user = User.objects.create_user(
            username=username,
            email=email,
            password=password,
            first_name=full_name
        )

        # ==========================================
        # CREATE STUDENT PROFILE
        # ==========================================

        StudentProfile.objects.create(
            user=user,
            full_name=full_name,
            email=email,
            role=role
        )

        # ==========================================
        # SUCCESS
        # ==========================================

        messages.success(
            request,
            "Registration successful! Please log in to continue."
        )

        return redirect("login")

    return render(
        request,
        "register.html"
    )

# ================= LOGIN =================

def login_view(request):

    # Already logged in
    if request.user.is_authenticated:
        return redirect("home")

    if request.method == "POST":

        username = request.POST.get("username", "").strip()
        password = request.POST.get("password", "")

        # Check that fields are not empty
        if not username or not password:

            messages.error(
                request,
                "Please enter both username and password."
            )

            return render(
                request,
                "login.html"
            )

        # Authenticate user
        user = authenticate(
            request,
            username=username,
            password=password
        )

        if user is not None:

            # Log the user in
            login(
                request,
                user
            )

            messages.success(
                request,
                f"Welcome back, {user.username}!"
            )

            return redirect("home")

        # Authentication failed
        messages.error(
            request,
            "Invalid username or password."
        )

    return render(
        request,
        "login.html"
    )


# ================= LOGOUT =================

def logout_view(request):

    logout(request)

    return redirect("login")


# ================= HOME / DASHBOARD =================
@login_required
def home(request):

    profile = StudentProfile.objects.filter(
        user=request.user
    ).first()

    announcements = Announcement.objects.filter(
        is_active=True
    ).order_by(
        '-created_at'
    )[:3]

    assignments = Assignment.objects.order_by(
        'due_date'
    )[:3]

    notifications = Notification.objects.filter(
        is_read=False
    ).order_by(
        '-created_at'
    )[:3]

    total_announcements = Announcement.objects.filter(
        is_active=True
    ).count()

    total_assignments = Assignment.objects.filter(
        status='Pending'
    ).count()

    # Count unique units from assignments
    total_units = Assignment.objects.values(
        'unit'
    ).distinct().count()

    context = {

        'profile': profile,

        'announcements': announcements,

        'assignments': assignments,

        'notifications': notifications,

        'total_announcements': total_announcements,

        'total_assignments': total_assignments,

        'total_units': total_units,

    }

    return render(
        request,
        'index.html',
        context
    )
# ================= ANNOUNCEMENTS =================

@login_required
def announcements(request):

    announcements_list = Announcement.objects.filter(
        is_active=True
    ).order_by('-created_at')

    return render(
        request,
        'announcements.html',
        {
            'announcements': announcements_list
        }
    )


# ================= ASSIGNMENTS =================

@login_required
def assignments(request):

    assignments_list = Assignment.objects.order_by(
        'due_date'
    )

    return render(
        request,
        'assignments.html',
        {
            'assignments': assignments_list
        }
    )


# ================= TIMETABLE =================
# ================= TIMETABLE CRUD =================

@login_required(login_url="login")
def timetable(request):

    timetables = Timetable.objects.order_by(
        "-created_at"
    )

    return render(
        request,
        "timetable.html",
        {
            "timetables": timetables
        }
    )


@login_required(login_url="login")
@class_rep_required
def timetable_create(request):

    if request.method == "POST":

        form = TimetableForm(
            request.POST,
            request.FILES
        )

        if form.is_valid():

            form.save()

            messages.success(
                request,
                "Timetable uploaded successfully."
            )

            return redirect("timetable")

    else:

        form = TimetableForm()

    return render(
        request,
        "timetable_form.html",
        {
            "form": form,
            "page_title": "Add Timetable"
        }
    )


@login_required(login_url="login")
@class_rep_required
def timetable_update(request, pk):

    timetable = get_object_or_404(
        Timetable,
        pk=pk
    )

    if request.method == "POST":

        form = TimetableForm(
            request.POST,
            request.FILES,
            instance=timetable
        )

        if form.is_valid():

            form.save()

            messages.success(
                request,
                "Timetable updated successfully."
            )

            return redirect("timetable")

    else:

        form = TimetableForm(
            instance=timetable
        )

    return render(
        request,
        "timetable_form.html",
        {
            "form": form,
            "page_title": "Edit Timetable",
            "timetable": timetable
        }
    )


@login_required(login_url="login")
@class_rep_required
def timetable_delete(request, pk):

    timetable = get_object_or_404(
        Timetable,
        pk=pk
    )

    if request.method == "POST":

        timetable.delete()

        messages.success(
            request,
            "Timetable deleted successfully."
        )

        return redirect("timetable")

    return render(
        request,
        "timetable_confirm_delete.html",
        {
            "timetable": timetable
        }
    )
# ================= PROFILE =================

@login_required
def profile(request):

    profile_data = StudentProfile.objects.filter(
        user=request.user
    ).first()

    if profile_data is None:

        profile_data = StudentProfile.objects.create(
            user=request.user,
            full_name=request.user.get_full_name(),
            email=request.user.email
        )

    return render(
        request,
        'profile.html',
        {
            'profile': profile_data
        }
    )


# ================= EDIT PROFILE =================

@login_required
def edit_profile(request):

    profile_data = StudentProfile.objects.filter(
        user=request.user
    ).first()

    if profile_data is None:

        profile_data = StudentProfile.objects.create(
            user=request.user,
            full_name=request.user.get_full_name(),
            email=request.user.email
        )

    if request.method == 'POST':

        profile_data.full_name = request.POST.get(
            'full_name'
        )

        profile_data.email = request.POST.get(
            'email'
        )

        profile_data.phone = request.POST.get(
            'phone'
        )

        profile_data.location = request.POST.get(
            'location'
        )

        profile_data.university = request.POST.get(
            'university'
        )

        profile_data.programme = request.POST.get(
            'programme'
        )

        profile_data.registration_number = request.POST.get(
            'registration_number'
        )

        profile_data.year_of_study = request.POST.get(
            'year_of_study'
        )

        profile_data.semester = request.POST.get(
            'semester'
        )

        profile_data.account_status = request.POST.get(
            'account_status'
        )

        profile_data.security_status = request.POST.get(
            'security_status'
        )

        profile_data.save()

        return redirect('profile')

    return render(
        request,
        'edit_profile.html',
        {
            'profile': profile_data
        }
    )




@login_required
@class_rep_required
def admin_dashboard(request):

    announcements_count = Announcement.objects.count()

    assignments_count = Assignment.objects.count()

    students_count = StudentProfile.objects.filter(
        role="student"
    ).count()

    context = {
        "announcements_count": announcements_count,
        "assignments_count": assignments_count,
        "students_count": students_count,
    }

    return render(
        request,
        "admin_dashboard.html",
        context
    )

@login_required
def create_announcement(request):

    if request.method == "POST":

        title = request.POST.get("title")

        message = request.POST.get("message")

        category = request.POST.get("category")

        is_important = request.POST.get("is_important")

        Announcement.objects.create(

            title=title,

            message=message,

            category=category,

            is_important=True if is_important else False,

            author=request.user.get_full_name() or request.user.username,

            is_active=True
        )

        messages.success(
            request,
            "Announcement posted successfully."
        )

        return redirect(
            "admin_dashboard"
        )

    return render(
        request,
        "create_announcement.html"
    )

@login_required
def manage_announcements(request):

    if request.user.student_profile.role != "class_rep":
        messages.error(
            request,
            "You are not authorized to access this page."
        )
        return redirect("home")

    announcements_list = Announcement.objects.all().order_by(
        "-created_at"
    )

    return render(
        request,
        "manage_announcements.html",
        {
            "announcements": announcements_list
        }
    )


@login_required
def edit_announcement(request, id):

    if request.user.student_profile.role != "class_rep":
        return redirect("home")

    announcement = get_object_or_404(
        Announcement,
        id=id
    )

    if request.method == "POST":

        announcement.title = request.POST.get("title")
        announcement.category = request.POST.get("category")
        announcement.message = request.POST.get("message")

        announcement.is_important = (
            request.POST.get("is_important") == "on"
        )

        announcement.save()

        messages.success(
            request,
            "Announcement updated successfully!"
        )

        return redirect("manage_announcements")

    return render(
        request,
        "edit_announcement.html",
        {
            "announcement": announcement
        }
    )


@login_required
def delete_announcement(request, id):

    if request.user.student_profile.role != "class_rep":
        return redirect("home")

    announcement = get_object_or_404(
        Announcement,
        id=id
    )

    if request.method == "POST":

        announcement.delete()

        messages.success(
            request,
            "Announcement deleted successfully!"
        )

    return redirect("manage_announcements")

@login_required
@class_rep_required
def manage_assignments(request):

    if request.method == "POST":

        title = request.POST.get("title")

        description = request.POST.get("description")

        unit = request.POST.get("unit")

        due_date = request.POST.get("due_date")

        Assignment.objects.create(
            title=title,
            description=description,
            unit=unit,
            due_date=due_date,
            status="Pending"
        )

        messages.success(
            request,
            "Assignment posted successfully."
        )

        return redirect("admin_dashboard")

    return render(
        request,
        "manage_assignments.html"
    )

@login_required
@class_rep_required
def manage_assignments(request):

    assignments_list = Assignment.objects.order_by(
        "due_date"
    )

    return render(
        request,
        "manage_assignments.html",
        {
            "assignments": assignments_list
        }
    )


@login_required
@class_rep_required
def edit_assignment(request, assignment_id):

    assignment = Assignment.objects.get(
        id=assignment_id
    )

    if request.method == "POST":

        assignment.title = request.POST.get(
            "title"
        )

        assignment.description = request.POST.get(
            "description"
        )

        assignment.unit = request.POST.get(
            "unit"
        )

        assignment.due_date = request.POST.get(
            "due_date"
        )

        assignment.status = request.POST.get(
            "status"
        )

        assignment.save()

        messages.success(
            request,
            "Assignment updated successfully."
        )

        return redirect(
            "manage_assignments"
        )

    return render(
        request,
        "edit_assignment.html",
        {
            "assignment": assignment
        }
    )


@login_required
@class_rep_required
def delete_assignment(request, assignment_id):

    assignment = Assignment.objects.get(
        id=assignment_id
    )

    if request.method == "POST":

        assignment.delete()

        messages.success(
            request,
            "Assignment deleted successfully."
        )

        return redirect(
            "manage_assignments"
        )

    return render(
        request,
        "delete_assignment.html",
        {
            "assignment": assignment
        }
    )


@login_required(login_url="login")
def post_announcement(request):

    # Only class rep can access
    if request.user.student_profile.role != "class_rep":
        messages.error(
            request,
            "You are not authorized to access this page."
        )
        return redirect("home")

    if request.method == "POST":

        title = request.POST.get("title")
        message = request.POST.get("message")
        category = request.POST.get("category")
        is_important = request.POST.get("is_important") == "on"

        Announcement.objects.create(
            title=title,
            message=message,
            category=category,
            is_important=is_important
        )

        messages.success(
            request,
            "Announcement posted successfully!"
        )

        return redirect("announcements")

    return render(
        request,
        "post_announcement.html"
    )

@login_required
@class_rep_required
def post_assignment(request):

    if request.method == "POST":

        Assignment.objects.create(
            title=request.POST.get("title"),
            description=request.POST.get("description"),
            unit=request.POST.get("unit"),
            due_date=request.POST.get("due_date"),
            status="Pending"
        )

        messages.success(
            request,
            "Assignment posted successfully!"
        )

        return redirect("manage_assignments")

    return render(
        request,
        "post_assignment.html"
    )