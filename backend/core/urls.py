from django.urls import path

from . import views


urlpatterns = [
    path("health/", views.health, name="health"),
    path("doctors/", views.doctors, name="doctors"),
    path("appointments/", views.appointments, name="appointments"),
    path("appointments/<int:appointment_id>/", views.appointment_detail, name="appointment_detail"),
    path("queries/", views.queries, name="queries"),
]

