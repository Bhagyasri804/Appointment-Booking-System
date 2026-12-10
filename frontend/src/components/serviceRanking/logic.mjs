export function rankServices(rows, query, metric) {
  const term = query.trim().toLowerCase()
  const field = metric === 'revenue' ? 'revenue' : 'bookingCount'
  return rows.filter(row => String(row.serviceName ?? '').toLowerCase().includes(term)).slice().sort((a,b) => (Number(b[field]) || 0) - (Number(a[field]) || 0) || String(a.serviceName ?? '').localeCompare(String(b.serviceName ?? '')))
}
