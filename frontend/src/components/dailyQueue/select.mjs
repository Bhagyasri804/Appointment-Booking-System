export function upcoming(rows, date) {
  return rows.filter(row => row.appointmentTime?.slice(0, 10) === date && ['PENDING','CONFIRMED'].includes(row.status))
    .sort((a,b) => a.appointmentTime.localeCompare(b.appointmentTime))
}
