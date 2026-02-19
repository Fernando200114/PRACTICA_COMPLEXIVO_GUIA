from rest_framework import serializers
from .models import Funciones, Reservas

class FuncionesSerializer(serializers.ModelSerializer):
    class Meta:
        model = Funciones
        fields = ["id","movie_title", "room","price","available_seats",]


# show es la parte del foreingKey movie_title es de la clase Funciones
# es para tener relacion y se coloca en la class de abajo 
class ReservasSerializer(serializers.ModelSerializer):
    movie_title = serializers.CharField(source="show_id.movie_title", read_only=True)

    class Meta:
        model = Reservas
        fields = ["id", "customer_name", "seats", "status","created_at","show_id","movie_title"]