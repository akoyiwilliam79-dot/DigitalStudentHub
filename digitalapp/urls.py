from django.urls import path
from . import views


urlpatterns = [

    # ================= DEFAULT PAGE =================

    path(
        "",
        views.login_view,
        name="login"
    ),


    # ================= DASHBOARD =================

    path(
        "home/",
        views.home,
        name="home"
    ),


    # ================= LOGIN =================

    path(
        "login/",
        views.login_view,
        name="login"
    ),


    # ================= REGISTER =================

    path(
        "register/",
        views.register_view,
        name="register"
    ),


    # ================= LOGOUT =================

    path(
        "logout/",
        views.logout_view,
        name="logout"
    ),


    # ================= ANNOUNCEMENTS =================

    path(
        "announcements/",
        views.announcements,
        name="announcements"
    ),


    # ================= ASSIGNMENTS =================

    path(
        "assignments/",
        views.assignments,
        name="assignments"
    ),


    # ================= TIMETABLE =================

    path(
        "timetable/",
        views.timetable,
        name="timetable"
    ),

    path(
        "timetable/add/",
        views.timetable_create,
        name="timetable_create"
    ),

    path(
        "timetable/<int:pk>/edit/",
        views.timetable_update,
        name="timetable_update"
    ),

    path(
        "timetable/<int:pk>/delete/",
        views.timetable_delete,
        name="timetable_delete"
    ),


    # ================= PROFILE =================

    path(
        "profile/",
        views.profile,
        name="profile"
    ),


    # ================= EDIT PROFILE =================

    path(
        "edit_profile/",
        views.edit_profile,
        name="edit_profile"
    ),


    # ================= CLASS REP DASHBOARD =================

    path(
        "admin-dashboard/",
        views.admin_dashboard,
        name="admin_dashboard"
    ),


    # ================= CREATE ANNOUNCEMENT =================

    path(
        "create-announcement/",
        views.create_announcement,
        name="create_announcement"
    ),


    # ================= MANAGE ANNOUNCEMENTS =================

    path(
        "manage-announcements/",
        views.manage_announcements,
        name="manage_announcements"
    ),

    path(
        "announcement/<int:id>/edit/",
        views.edit_announcement,
        name="edit_announcement"
    ),

    path(
        "announcement/<int:id>/delete/",
        views.delete_announcement,
        name="delete_announcement"
    ),


    # ================= MANAGE ASSIGNMENTS =================

    path(
        "manage-assignments/",
        views.manage_assignments,
        name="manage_assignments"
    ),

    path(
        "edit-assignment/<int:assignment_id>/",
        views.edit_assignment,
        name="edit_assignment"
    ),

    path(
        "delete-assignment/<int:assignment_id>/",
        views.delete_assignment,
        name="delete_assignment"
    ),

    path(
        "post-assignment/",
        views.post_assignment,
        name="post_assignment"
    ),


    # ================= POST ANNOUNCEMENT =================

    path(
        "post-announcement/",
        views.post_announcement,
        name="post_announcement"
    ),

]