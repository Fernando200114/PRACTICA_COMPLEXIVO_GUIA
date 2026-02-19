from django.db import models
from django.core.validators import MinValueValidator, MaxValueValidator

class Funciones(models.Model):
    movie_title = models.CharField(max_length=120, unique=True)
    room = models.CharField(max_length=120)
    price = models.DecimalField(max_digits=10,decimal_places=2,default=0)
    available_seats = models.IntegerField(validators=[MinValueValidator(0), MaxValueValidator(120)])


    def __str__(self):
        return self.movie_title

class Reservas(models.Model):
    show_id= models.ForeignKey(Funciones, on_delete=models.PROTECT, related_name="reservas")
    customer_name = models.CharField(max_length=120)
    seats = models.IntegerField(validators=[MinValueValidator(0), MaxValueValidator(120)])
    
    class Status(models.TextChoices):
        RESERVED = "reservado", "Reservado"
        CONFIRMED = "en_proceso", "En proceso"
        FINALIZADO = "finalizado", "Finalizado"

    status = models.CharField(
        max_length=20,
        choices=Status.choices,
        default=Status.RESERVED
    )
#Sin comas al terminar aqui para continuar 

    created_at = models.DateTimeField(auto_now_add=True)



    def __str__(self):
        return f"{self.seats} {self.customer_name}"