from rest_framework.decorators import action  # Add this line
from rest_framework import viewsets
from .models import Department, Staff, Page
from .serializers import DepartmentSerializer, StaffSerializer, PageSerializer
from rest_framework import viewsets, status
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from .models import Department, Staff, Page
from .serializers import DepartmentSerializer, StaffSerializer, PageSerializer, CreatePageSerializer

class DepartmentViewSet(viewsets.ModelViewSet):
    queryset = Department.objects.all()
    serializer_class = DepartmentSerializer
    permission_classes = [IsAuthenticated]

class StaffViewSet(viewsets.ModelViewSet):
    queryset = Staff.objects.all()
    serializer_class = StaffSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        queryset = super().get_queryset()
        department_id = self.request.query_params.get('department')
        if department_id:
            queryset = queryset.filter(department_id=department_id)
        return queryset

class PageViewSet(viewsets.ModelViewSet):
    queryset = Page.objects.all()
    permission_classes = [IsAuthenticated]
    
    def get_serializer_class(self):
        if self.action in ['create', 'update', 'partial_update']:
            return CreatePageSerializer
        return PageSerializer
    
    def get_queryset(self):
        queryset = super().get_queryset()
        user = self.request.user
        
        # Staff can only see pages sent to them
        if hasattr(user, 'staff'):
            return queryset.filter(recipient__user=user)
        
        # Admins can see all pages
        return queryset
    
    def perform_create(self, serializer):
        serializer.save(sender=self.request.user)
    
    @action(detail=True, methods=['post'])
    def acknowledge(self, request, pk=None):
        page = self.get_object()
        if page.recipient.user != request.user:
            return Response(
                {'error': 'You can only acknowledge pages sent to you.'},
                status=status.HTTP_403_FORBIDDEN
            )
        page.is_acknowledged = True
        page.save()
        return Response({'status': 'page acknowledged'})