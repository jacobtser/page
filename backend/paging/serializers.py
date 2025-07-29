from rest_framework import serializers
from .models import Department, Staff, Page
from django.contrib.auth import get_user_model

User = get_user_model()

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ('id', 'username', 'first_name', 'last_name', 'email')

class DepartmentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Department
        fields = '__all__'

class StaffSerializer(serializers.ModelSerializer):
    user = UserSerializer()
    department = DepartmentSerializer()
    
    class Meta:
        model = Staff
        fields = '__all__'

class PageSerializer(serializers.ModelSerializer):
    sender = UserSerializer(read_only=True)
    recipient = StaffSerializer(read_only=True)
    
    class Meta:
        model = Page
        fields = '__all__'
        read_only_fields = ('is_acknowledged', 'created_at', 'updated_at')

class CreatePageSerializer(serializers.ModelSerializer):
    class Meta:
        model = Page
        fields = ('recipient', 'message', 'priority')