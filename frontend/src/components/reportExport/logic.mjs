export function monthlyCsv(rows) {
  const cell = value => {
    let str = String(value ?? '')
    if (/^[\s]*[=+@-]/.test(str)) str = "'" + str
    return '"' + str.replaceAll('"', '""') + '"'
  }
  return [['Month', 'Bookings', 'Completed', 'Cancelled'], ...rows.map(r => [r.month, r.totalAppointments, r.completedAppointments, r.cancelledAppointments])].map(row => row.map(cell).join(',')).join('\r\n')
}
