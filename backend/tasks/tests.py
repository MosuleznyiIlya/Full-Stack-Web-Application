from django.contrib.auth import get_user_model
from django.test import TestCase
from rest_framework.test import APIClient

from .models import Task

User = get_user_model()


class TaskManagementAPITests(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.admin = User.objects.create_superuser("admin@example.com", "StrongPass123!")

    def test_register_login_and_task_crud_with_filters(self):
        register_response = self.client.post(
            "/api/auth/register/",
            {
                "email": "user@example.com",
                "password": "StrongPass123!",
                "password2": "StrongPass123!",
            },
            format="json",
        )

        self.assertEqual(register_response.status_code, 201)
        self.assertIn("access", register_response.data)
        self.assertEqual(register_response.data["user"]["role"], "user")

        login_response = self.client.post(
            "/api/auth/login/",
            {"email": "user@example.com", "password": "StrongPass123!"},
            format="json",
        )

        self.assertEqual(login_response.status_code, 200)
        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {login_response.data['access']}")

        create_response = self.client.post(
            "/api/tasks/",
            {
                "title": "Write API tests",
                "description": "Cover the task workflow.",
                "status": Task.Status.TODO,
                "priority": Task.Priority.HIGH,
                "due_date": "2026-07-01",
            },
            format="json",
        )

        self.assertEqual(create_response.status_code, 201)
        task_id = create_response.data["id"]

        list_response = self.client.get("/api/tasks/?status=todo&priority=high&search=api")
        self.assertEqual(list_response.status_code, 200)
        self.assertEqual(len(list_response.data), 1)

        update_response = self.client.put(
            f"/api/tasks/{task_id}/",
            {
                "title": "Write API tests",
                "description": "Cover the task workflow.",
                "status": Task.Status.DONE,
                "priority": Task.Priority.HIGH,
                "due_date": "2026-07-01",
            },
            format="json",
        )
        self.assertEqual(update_response.status_code, 200)
        self.assertEqual(update_response.data["status"], Task.Status.DONE)

        delete_response = self.client.delete(f"/api/tasks/{task_id}/")
        self.assertEqual(delete_response.status_code, 204)

    def test_regular_user_only_sees_own_tasks(self):
        owner = User.objects.create_user("owner@example.com", "StrongPass123!")
        other = User.objects.create_user("other@example.com", "StrongPass123!")
        Task.objects.create(owner=owner, title="Visible task")
        Task.objects.create(owner=other, title="Hidden task")

        self.client.force_authenticate(owner)
        response = self.client.get("/api/tasks/")

        self.assertEqual(response.status_code, 200)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]["title"], "Visible task")

    def test_admin_can_view_stats_and_delete_users(self):
        user = User.objects.create_user("member@example.com", "StrongPass123!")
        Task.objects.create(owner=user, title="Todo task", status=Task.Status.TODO)
        Task.objects.create(owner=user, title="Done task", status=Task.Status.DONE)

        self.client.force_authenticate(self.admin)

        users_response = self.client.get("/api/admin/users/")
        self.assertEqual(users_response.status_code, 200)
        self.assertGreaterEqual(len(users_response.data), 2)

        stats_response = self.client.get("/api/admin/stats/")
        self.assertEqual(stats_response.status_code, 200)
        self.assertEqual(stats_response.data["users_count"], 2)
        self.assertEqual(stats_response.data["tasks_count"], 2)
        self.assertEqual(stats_response.data["tasks_by_status"]["todo"], 1)
        self.assertEqual(stats_response.data["tasks_by_status"]["done"], 1)

        delete_response = self.client.delete(f"/api/admin/users/{user.id}/")
        self.assertEqual(delete_response.status_code, 204)
        self.assertFalse(User.objects.filter(id=user.id).exists())
