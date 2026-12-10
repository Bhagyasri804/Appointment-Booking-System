export function calendarFile(row) {
  const start = new Date(row.appointmentTime)
  const duration = Number(row.durationMinutes)
  if (!Number.isFinite(start.getTime()) || !row.appointmentTime || !(duration > 0) || !Number.isFinite(duration)) return null
  const end = new Date(start.getTime() + duration * 60000)
  if (!Number.isFinite(end.getTime())) return null
  const stamp = d => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')
  const esc = s => String(s ?? '').replace(/\\/g, '\\\\').replace(/\r?\n/g, '\\n').replace(/;/g, '\\;').replace(/,/g, '\\,')
  return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Appointment Booking//Calendar//EN','BEGIN:VEVENT',`UID:${esc(row.id)}@appointment-booking`,`DTSTAMP:${stamp(new Date())}`,`DTSTART:${stamp(start)}`,`DTEND:${stamp(end)}`,`SUMMARY:${esc(row.serviceName || row.title || 'Appointment')}`,'END:VEVENT','END:VCALENDAR',''].join('\r\n')
}
