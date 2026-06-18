from django.db.models import Count
from rest_framework import generics, status
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework_simplejwt.tokens import RefreshToken, TokenError

from tasks.models import Task

from .models import User
from .permissions import IsAdminRole
from .serializers import LoginSerializer, RegisterSerializer, UserSerializer, build_token_payload


class RegisterAPIView(generics.CreateAPIView):
    permission_classes = (AllowAny,)
    serializer_class = RegisterSerializer

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.save()
        return Response(build_token_payload(user), status=status.HTTP_201_CREATED)


class LoginAPIView(APIView):
    permission_classes = (AllowAny,)

    def post(self, request):
        serializer = LoginSerializer(data=request.data, context={"request": request})
        serializer.is_valid(raise_exception=True)
        return Response(build_token_payload(serializer.validated_data["user"]))


class LogoutAPIView(APIView):
    permission_classes = (IsAuthenticated,)

    def post(self, request):
        refresh_token = request.data.get("refresh")
        if not refresh_token:
            return Response({"refresh": "This field is required."}, status=status.HTTP_400_BAD_REQUEST)

        try:
            RefreshToken(refresh_token).blacklist()
        except TokenError:
            return Response({"refresh": "Invalid refresh token."}, status=status.HTTP_400_BAD_REQUEST)

        return Response(status=status.HTTP_204_NO_CONTENT)


class AdminUserListAPIView(generics.ListAPIView):
    permission_classes = (IsAdminRole,)
    serializer_class = UserSerializer
    queryset = User.objects.order_by("-date_joined")


class AdminUserDetailAPIView(generics.DestroyAPIView):
    permission_classes = (IsAdminRole,)
    queryset = User.objects.all()

    def destroy(self, request, *args, **kwargs):
        if request.user.pk == int(kwargs["pk"]):
            return Response(
                {"detail": "You cannot delete your own account."},
                status=status.HTTP_400_BAD_REQUEST,
            )
        return super().destroy(request, *args, **kwargs)


class AdminStatsAPIView(APIView):
    permission_classes = (IsAdminRole,)

    def get(self, request):
        status_counts = dict(
            Task.objects.values_list("status").annotate(total=Count("id")).order_by("status")
        )
        return Response(
            {
                "users_count": User.objects.count(),
                "tasks_count": Task.objects.count(),
                "tasks_by_status": {
                    Task.Status.TODO: status_counts.get(Task.Status.TODO, 0),
                    Task.Status.IN_PROGRESS: status_counts.get(Task.Status.IN_PROGRESS, 0),
                    Task.Status.DONE: status_counts.get(Task.Status.DONE, 0),
                },
            }
        )
