export function describe(row) {
  const flags = [row.status === 'PENDING' && 'Pending approval', !row.providerId && 'Missing provider', !row.serviceId && 'Missing service'].filter(Boolean)
  return `#${row.id} · ${row.serviceName || row.title || 'Booking'} · ${flags.join(', ')}`
}
