export function describe(row) {
  return `${row.serviceName || row.title || 'Appointment'} · ${row.providerName || 'Provider'} · ${new Date(row.appointmentTime).toLocaleString()}`
}
