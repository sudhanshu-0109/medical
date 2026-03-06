import json
from datetime import date as date_cls

from django.http import HttpRequest, JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_http_methods

from .models import Appointment, Doctor, Query


def _json_body(request: HttpRequest) -> dict:
    try:
        raw = request.body.decode("utf-8") if request.body else ""
        return json.loads(raw) if raw else {}
    except Exception:
        return {}


def _doctor_to_dict(d: Doctor) -> dict:
    return {
        "id": d.id,
        "name": d.name,
        "specialization": d.specialization,
        "email": d.email,
        "experience": d.experience,
        "rating": float(d.rating),
        "isActive": d.is_active,
        "password": d.password,
    }


def _appointment_to_dict(a: Appointment) -> dict:
    return {
        "id": a.id,
        "queueNumber": a.queue_number,
        "patientId": a.patient_id,
        "patientName": a.patient_name,
        "doctorId": a.doctor_id,
        "doctorName": a.doctor.name,
        "department": a.department,
        "date": a.date.isoformat(),
        "time": a.time,
        "priority": a.priority,
        "status": a.status,
        "symptoms": a.symptoms,
        "rejectionReason": a.rejection_reason,
        "createdAt": a.created_at.isoformat(),
        "updatedAt": a.updated_at.isoformat(),
    }


def _query_to_dict(q: Query) -> dict:
    return {
        "id": q.id,
        "patientId": q.patient_id,
        "patientName": q.patient_name,
        "age": q.age,
        "gender": q.gender,
        "symptoms": q.symptoms,
        "duration": q.duration,
        "urgency": q.urgency,
        "additionalDetails": q.additional_details,
        "suggestedDepartment": q.suggested_department,
        "contactNumber": q.contact_number,
        "status": q.status,
        "createdAt": q.created_at.isoformat(),
        "updatedAt": q.updated_at.isoformat(),
    }


def _ensure_seed_doctors() -> None:
    if Doctor.objects.exists():
        return
    seed = [
        dict(name="Dr. Rajesh Sharma", specialization="Cardiology", email="rajesh@hospital.com", experience="15 yrs", rating=4.9, password="doctor123"),
        dict(name="Dr. Meera Kapoor", specialization="Dermatology", email="meera@hospital.com", experience="12 yrs", rating=4.8, password="doctor123"),
        dict(name="Dr. Arjun Patel", specialization="Orthopedics", email="arjun@hospital.com", experience="18 yrs", rating=4.7, password="doctor123"),
        dict(name="Dr. Kavita Nair", specialization="Neurology", email="kavita@hospital.com", experience="14 yrs", rating=4.9, password="doctor123"),
        dict(name="Dr. Rahul Verma", specialization="Pulmonology", email="rahul@hospital.com", experience="10 yrs", rating=4.6, password="doctor123"),
        dict(name="Dr. Priya Iyer", specialization="General Medicine", email="priya@hospital.com", experience="8 yrs", rating=4.8, password="doctor123"),
        dict(name="Dr. Vikram Singh", specialization="Dentist", email="vikram@hospital.com", experience="11 yrs", rating=4.7, password="doctor123"),
        dict(name="Dr. Ananya Bose", specialization="Ophthalmology", email="ananya@hospital.com", experience="9 yrs", rating=4.8, password="doctor123"),
        dict(name="Dr. Amit Khanna", specialization="Cardiology", email="amit@hospital.com", experience="16 yrs", rating=4.9, password="doctor123"),
        dict(name="Dr. Sneha Joshi", specialization="Dermatology", email="sneha@hospital.com", experience="7 yrs", rating=4.6, password="doctor123"),
        dict(name="Dr. Sunita Rao", specialization="Gynaecology", email="sunita@hospital.com", experience="20 yrs", rating=4.9, password="doctor123"),
        dict(name="Dr. Kiran Desai", specialization="Gastroenterology", email="kiran@hospital.com", experience="13 yrs", rating=4.7, password="doctor123"),
        dict(name="Dr. Sunil Mehta", specialization="Endocrinology", email="sunil@hospital.com", experience="17 yrs", rating=4.8, password="doctor123"),
        dict(name="Dr. Rekha Pillai", specialization="Nephrology", email="rekha@hospital.com", experience="11 yrs", rating=4.7, password="doctor123"),
    ]
    Doctor.objects.bulk_create([Doctor(**d) for d in seed])


@require_http_methods(["GET"])
def health(request: HttpRequest):
    return JsonResponse({"ok": True})


@csrf_exempt
@require_http_methods(["GET", "POST"])
def doctors(request: HttpRequest):
    if request.method == "GET":
        _ensure_seed_doctors()
        docs = Doctor.objects.filter(is_active=True).order_by("specialization", "name")
        return JsonResponse({"items": [_doctor_to_dict(d) for d in docs]})
    body = _json_body(request)
    try:
        doc = Doctor.objects.create(
            name=str(body.get("name") or ""),
            specialization=str(body.get("specialization") or ""),
            email=str(body.get("email") or ""),
            experience=str(body.get("experience") or ""),
            password=str(body.get("password") or "doctor123"),
        )
    except Exception as exc:
        return JsonResponse({"error": f"Could not create doctor: {exc}"}, status=400)
    return JsonResponse({"item": _doctor_to_dict(doc)}, status=201)


@csrf_exempt
@require_http_methods(["GET", "POST"])
def appointments(request: HttpRequest):
    if request.method == "GET":
        doctor_id = request.GET.get("doctorId")
        patient_id = request.GET.get("patientId")
        qs = Appointment.objects.select_related("doctor").all().order_by("-created_at")
        if doctor_id:
            qs = qs.filter(doctor_id=int(doctor_id))
        if patient_id:
            qs = qs.filter(patient_id=int(patient_id))
        return JsonResponse({"items": [_appointment_to_dict(a) for a in qs]})

    body = _json_body(request)
    _ensure_seed_doctors()

    try:
        doctor_id = int(body.get("doctorId"))
        doctor = Doctor.objects.get(id=doctor_id)
    except Exception:
        return JsonResponse({"error": "Invalid doctorId"}, status=400)

    try:
        appt_date = body.get("date")
        appt_date = date_cls.fromisoformat(appt_date)
    except Exception:
        return JsonResponse({"error": "Invalid date (expected YYYY-MM-DD)"}, status=400)

    a = Appointment(
        doctor=doctor,
        patient_id=int(body.get("patientId")),
        patient_name=str(body.get("patientName") or ""),
        department=str(body.get("department") or doctor.specialization),
        symptoms=str(body.get("symptoms") or ""),
        date=appt_date,
        time=str(body.get("time") or ""),
        priority=str(body.get("priority") or "Normal"),
        status="pending",
    )
    a.save()
    return JsonResponse({"item": _appointment_to_dict(a)}, status=201)


@csrf_exempt
@require_http_methods(["PATCH"])
def appointment_detail(request: HttpRequest, appointment_id: int):
    body = _json_body(request)
    try:
        a = Appointment.objects.select_related("doctor").get(id=appointment_id)
    except Appointment.DoesNotExist:
        return JsonResponse({"error": "Appointment not found"}, status=404)

    if "status" in body:
        a.status = str(body["status"])
    if "date" in body:
        try:
            a.date = date_cls.fromisoformat(body["date"])
        except Exception:
            return JsonResponse({"error": "Invalid date"}, status=400)
    if "time" in body:
        a.time = str(body["time"])
    if "rejectionReason" in body:
        a.rejection_reason = str(body["rejectionReason"] or "")

    a.save()
    return JsonResponse({"item": _appointment_to_dict(a)})


@csrf_exempt
@require_http_methods(["GET", "POST"])
def queries(request: HttpRequest):
    if request.method == "GET":
        patient_id = request.GET.get("patientId")
        qs = Query.objects.all().order_by("-created_at")
        if patient_id:
            qs = qs.filter(patient_id=int(patient_id))
        return JsonResponse({"items": [_query_to_dict(q) for q in qs]})

    body = _json_body(request)
    q = Query(
        patient_id=int(body.get("patientId")),
        patient_name=str(body.get("patientName") or ""),
        age=body.get("age") if body.get("age") not in ("", None) else None,
        gender=str(body.get("gender") or ""),
        symptoms=str(body.get("symptoms") or ""),
        duration=str(body.get("duration") or ""),
        urgency=str(body.get("urgency") or "Normal"),
        additional_details=str(body.get("additionalDetails") or ""),
        suggested_department=str(body.get("suggestedDepartment") or ""),
        contact_number=str(body.get("contactNumber") or ""),
        status="open",
    )
    q.save()
    return JsonResponse({"item": _query_to_dict(q)}, status=201)

from django.shortcuts import render

# Create your views here.
