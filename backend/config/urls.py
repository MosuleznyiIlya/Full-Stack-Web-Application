from django.contrib import admin
from django.urls import include, path

from accounts.views import AdminStatsAPIView, AdminUserDetailAPIView, AdminUserListAPIView

urlpatterns = [
    path("django-admin/", admin.site.urls),
    path("api/auth/", include("accounts.urls")),
    path("api/admin/users/", AdminUserListAPIView.as_view(), name="admin_users"),
    path("api/admin/users/<int:pk>/", AdminUserDetailAPIView.as_view(), name="admin_user_detail"),
    path("api/admin/stats/", AdminStatsAPIView.as_view(), name="admin_stats"),
    path("api/", include("tasks.urls")),
]
