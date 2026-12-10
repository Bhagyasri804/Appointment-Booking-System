export function filterVisits(rows, query, status) {
  const term = query.trim().toLowerCase()
  return rows.filter(row => (status === 'ALL' || row.status === status) && [row.id, row.serviceName, row.title, row.providerName].some(value => String(value ?? '').toLowerCase().includes(term)))
}
