from rest_framework import viewsets

from .models import Task
from .serializers import TaskSerializer
from .services import TaskService


class TaskViewSet(viewsets.ModelViewSet):
    serializer_class = TaskSerializer

    def get_queryset(self):
        queryset = TaskService.visible_for_user(self.request.user)
        return TaskService.apply_filters(queryset, self.request.query_params)

    def perform_create(self, serializer):
        serializer.save(owner=self.request.user)
