from django.urls import path
from rest_framework.routers import DefaultRouter
from .views import FuncionesViewSet, ReservasViewSet
from .service_types_views import movie_catalog_list_create, movie_catalog_detail
from .vehicle_services_views import reservation_events_list_create, reservation_events_detail

router = DefaultRouter()
router.register(r"funciones", FuncionesViewSet, basename="funciones")
router.register(r"reservas", ReservasViewSet, basename="reservas")

urlpatterns = [
    # Mongo
    path("service-types/", movie_catalog_list_create),
    path("service-types/<str:id>/", movie_catalog_detail), #tiene el id es con mongo

    path("vehicle-services/", reservation_events_list_create),
    path("vehicle-services/<str:id>/", reservation_events_detail), # tiene id es con mongo 
]


urlpatterns += router.urls
