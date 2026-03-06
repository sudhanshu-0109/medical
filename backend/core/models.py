from django.db import models, transaction
from django.db.models import Max


class Doctor(models.Model):
    name = models.CharField(max_length=120)
    specialization = models.CharField(max_length=80)
    email = models.EmailField(unique=True)
    password = models.CharField(max_length=128, default="doctor123")
    experience = models.CharField(max_length=40, blank=True, default="")
    rating = models.DecimalField(max_digits=3, decimal_places=1, default=4.5)
    is_active = models.BooleanField(default=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self) -> str:  # pragma: no cover
        return f"{self.name} ({self.specialization})"


class Appointment(models.Model):
    STATUS_CHOICES = [
        ("pending", "Pending"),
        ("accepted", "Accepted"),
        ("rejected", "Rejected"),
        ("rescheduled", "Rescheduled"),
        ("completed", "Completed"),
    ]
    PRIORITY_CHOICES = [
        ("Normal", "Normal"),
        ("Urgent", "Urgent"),
        ("Emergency", "Emergency"),
    ]

    doctor = models.ForeignKey(Doctor, on_delete=models.PROTECT, related_name="appointments")

    patient_id = models.IntegerField()
    patient_name = models.CharField(max_length=120)

    department = models.CharField(max_length=80)
    symptoms = models.TextField()

    date = models.DateField()
    time = models.CharField(max_length=20)

    priority = models.CharField(max_length=12, choices=PRIORITY_CHOICES, default="Normal")
    status = models.CharField(max_length=12, choices=STATUS_CHOICES, default="pending")
    rejection_reason = models.CharField(max_length=250, blank=True, default="")

    # Queue is independent for each doctor (per day).
    queue_number = models.IntegerField(null=True, blank=True, db_index=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        indexes = [
            models.Index(fields=["doctor", "date", "queue_number"]),
        ]

    def assign_queue_number_if_needed(self) -> None:
        if self.queue_number:
            return
        # Ensure queue numbers are sequential per-doctor per-day.
        with transaction.atomic():
            max_q = (
                Appointment.objects.select_for_update()
                .filter(doctor=self.doctor, date=self.date)
                .aggregate(m=Max("queue_number"))
                .get("m")
            )
            self.queue_number = int(max_q or 0) + 1

    def save(self, *args, **kwargs):  # pragma: no cover
        if self._state.adding:
            self.assign_queue_number_if_needed()
        return super().save(*args, **kwargs)


class Query(models.Model):
    STATUS_CHOICES = [
        ("open", "Open"),
        ("reviewed", "Reviewed"),
        ("closed", "Closed"),
    ]

    patient_id = models.IntegerField()
    patient_name = models.CharField(max_length=120)
    age = models.IntegerField(null=True, blank=True)
    gender = models.CharField(max_length=10, blank=True, default="")

    symptoms = models.TextField()
    duration = models.CharField(max_length=40, blank=True, default="")
    urgency = models.CharField(max_length=20, blank=True, default="Normal")
    additional_details = models.TextField(blank=True, default="")
    suggested_department = models.CharField(max_length=80, blank=True, default="")
    contact_number = models.CharField(max_length=80, blank=True, default="")

    status = models.CharField(max_length=12, choices=STATUS_CHOICES, default="open")

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self) -> str:  # pragma: no cover
        return f"Query #{self.id} - {self.patient_name}"
