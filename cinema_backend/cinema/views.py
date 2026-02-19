from rest_framework import viewsets
from rest_framework.permissions import AllowAny
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework.filters import SearchFilter, OrderingFilter
from .models import Funciones, Reservas
from .serializers import FuncionesSerializer, ReservasSerializer
from .permissions import IsAdminOrReadOnly

class FuncionesViewSet(viewsets.ModelViewSet):
    queryset = Funciones.objects.all().order_by("id")
    serializer_class = FuncionesSerializer
    permission_classes = [IsAdminOrReadOnly]
    filter_backends = [DjangoFilterBackend, SearchFilter, OrderingFilter]
    search_fields = ["movie_title"]
    ordering_fields = ["id", "movie_title"]

# Show llamamos a forentKay
class ReservasViewSet(viewsets.ModelViewSet):
    queryset = Reservas.objects.select_related("show_id").all().order_by("-id")
    serializer_class = ReservasSerializer
    permission_classes = [IsAdminOrReadOnly]
    filter_backends = [DjangoFilterBackend, SearchFilter, OrderingFilter]
    filterset_fields = ["show_id","status"]
    search_fields = ["customer_name", "seats","show_id__movie_title"]
    ordering_fields = ["id", "customer_name", "status", "created_at"]
# Relacion asi mismo


    def get_permissions(self):
        # Público: SOLO listar vehículos
        if self.action == "list":
            return [AllowAny()]
        return super().get_permissions()