async function request(path, { method = 'GET', body } = {}) {
  const res = await fetch(path, {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const msg = data?.error || `Request failed (${res.status})`;
    throw new Error(msg);
  }
  return data;
}

export async function apiHealth() {
  return request('/api/health/');
}

export async function apiListDoctors() {
  const data = await request('/api/doctors/');
  return data.items || [];
}

export async function apiCreateDoctor(payload) {
  const data = await request('/api/doctors/', { method: 'POST', body: payload });
  return data.item;
}

export async function apiListAppointments({ doctorId, patientId } = {}) {
  const params = new URLSearchParams();
  if (doctorId) params.set('doctorId', String(doctorId));
  if (patientId) params.set('patientId', String(patientId));
  const qs = params.toString();
  const data = await request(`/api/appointments/${qs ? `?${qs}` : ''}`);
  return data.items || [];
}

export async function apiCreateAppointment(payload) {
  const data = await request('/api/appointments/', { method: 'POST', body: payload });
  return data.item;
}

export async function apiUpdateAppointment(id, updates) {
  const data = await request(`/api/appointments/${id}/`, { method: 'PATCH', body: updates });
  return data.item;
}

export async function apiListQueries({ patientId } = {}) {
  const params = new URLSearchParams();
  if (patientId) params.set('patientId', String(patientId));
  const qs = params.toString();
  const data = await request(`/api/queries/${qs ? `?${qs}` : ''}`);
  return data.items || [];
}

export async function apiCreateQuery(payload) {
  const data = await request('/api/queries/', { method: 'POST', body: payload });
  return data.item;
}

