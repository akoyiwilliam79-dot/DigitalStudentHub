from django.contrib import admin

from .models import *


@admin.register(StudentProfile)
class StudentProfileAdmin(admin.ModelAdmin):

    list_display = (
        'full_name',
        'university',
        'programme',
        'year_of_study',
        'semester',
        'account_status'
    )


@admin.register(Announcement)
class AnnouncementAdmin(admin.ModelAdmin):

    list_display = (
        'title',
        'category',
        'created_at',
        'is_active'
    )

    list_filter = (
        'category',
        'is_active'
    )

    search_fields = (
        'title',
        'message'
    )


@admin.register(Assignment)
class AssignmentAdmin(admin.ModelAdmin):

    list_display = (
        'title',
        'unit',
        'due_date',
        'status'
    )

    list_filter = (
        'status',
    )

    search_fields = (
        'title',
        'unit'
    )


@admin.register(Timetable)
class TimetableAdmin(admin.ModelAdmin):

    list_display = (
        'title',
        'image',
        'created_at',
        'updated_at',
    )

    list_filter = (
        'created_at',
        'updated_at',
    )

    search_fields = (
        'title',
    )
@admin.register(Notification)
class NotificationAdmin(admin.ModelAdmin):

    list_display = (
        'title',
        'notification_type',
        'is_read',
        'created_at'
    )

    list_filter = (
        'notification_type',
        'is_read'
    )

    search_fields = (
        'title',
        'message'
    )