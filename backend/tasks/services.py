from django.db.models import Q, QuerySet

from .models import Task


class TaskService:
    @staticmethod
    def visible_for_user(user) -> QuerySet[Task]:
        if user.role == "admin" or user.is_superuser:
            return Task.objects.select_related("owner").all()
        return Task.objects.select_related("owner").filter(owner=user)

    @staticmethod
    def apply_filters(queryset: QuerySet[Task], params) -> QuerySet[Task]:
        status_value = params.get("status")
        priority = params.get("priority")
        search = params.get("search")

        if status_value:
            queryset = queryset.filter(status=status_value)
        if priority:
            queryset = queryset.filter(priority=priority)
        if search:
            queryset = queryset.filter(Q(title__icontains=search.strip()))

        return queryset

    @staticmethod
    def create_task(user, validated_data) -> Task:
        return Task.objects.create(owner=user, **validated_data)
