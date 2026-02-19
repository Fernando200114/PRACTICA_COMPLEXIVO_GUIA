from rest_framework import serializers
from django.core.validators import MinValueValidator, MaxValueValidator


class MovieCatalogTypeSerializer(serializers.Serializer):
    movie_title = serializers.CharField(max_length=120)
    genre = serializers.CharField(required=False, allow_blank=True)
    duration_min = serializers.IntegerField(validators=[MinValueValidator(0), MaxValueValidator(120)])
    rating= serializers.CharField()
    is_active = serializers.BooleanField(default=True)

class ReservationEventSerializer(serializers.Serializer):
    reservation_id = serializers.IntegerField()  # ID de la reserva en PostgreSQL
    event_type = serializers.ChoiceField(choices=["CREATED", "CONFIRMED", "CANCELLED", "CHECKED_IN"])
    source = serializers.ChoiceField(choices=["WEB", "MOBILE", "SYSTEM"])
    note = serializers.CharField(required=False, allow_blank=True)
    created_at = serializers.DateTimeField(required=False)  # auto-generado en MongoD1C