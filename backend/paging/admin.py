from django.contrib import admin
from .models import Department, Staff, Page

@admin.register(Department)
class DepartmentAdmin(admin.ModelAdmin):
    list_display = ('name', 'description')
    search_fields = ('name',)

@admin.register(Staff)
class StaffAdmin(admin.ModelAdmin):
    list_display = ('user', 'department', 'phone_number', 'is_available')
    list_filter = ('department', 'is_available')
    search_fields = ('user__username', 'user__first_name', 'user__last_name')

@admin.register(Page)
class PageAdmin(admin.ModelAdmin):
    list_display = ('id', 'sender', 'recipient', 'priority', 'is_acknowledged', 'created_at')
    list_filter = ('priority', 'is_acknowledged', 'created_at')
    search_fields = ('message', 'sender__username', 'recipient__user__username')
    readonly_fields = ('created_at', 'updated_at')