export function describe(row) {
  const date = row.createdAt ? new Date(row.createdAt).toLocaleString() : 'Date unavailable'
  return `${row.title || 'Notification'} · ${date}${row.relatedAppointmentId ? ` · Booking #${row.relatedAppointmentId}` : ''}`
}
