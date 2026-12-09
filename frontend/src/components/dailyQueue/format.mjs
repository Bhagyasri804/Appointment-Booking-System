export function describe(row) {
  const minutes = Number(row.durationMinutes) || 0
  return `${row.appointmentTime.slice(11,16)} · ${row.serviceName || 'Consultation'} · ${minutes} min · ${row.status}`
}
