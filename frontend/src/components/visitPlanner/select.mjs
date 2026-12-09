export function upcoming(rows, now = Date.now()) {
  return rows.filter(row => ['PENDING', 'CONFIRMED'].includes(row.status) && Date.parse(row.appointmentTime) > now)
    .sort((a, b) => Date.parse(a.appointmentTime) - Date.parse(b.appointmentTime))
}
