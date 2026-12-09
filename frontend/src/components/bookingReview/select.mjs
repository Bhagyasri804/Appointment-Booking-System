export function upcoming(rows) {
  return rows.filter(row => row.status === 'PENDING' || !row.providerId || !row.serviceId)
    .sort((a,b) => String(a.appointmentTime || '').localeCompare(String(b.appointmentTime || '')))
}
