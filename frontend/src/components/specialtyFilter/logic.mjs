export function specialties(rows) {
  return [...new Set(rows.map(r => String(r.specialization || '').trim()).filter(Boolean))].sort((a,b) => a.localeCompare(b))
}
export function matching(rows, specialty) {
  return rows.filter(r => !specialty || String(r.specialization || '').trim() === specialty)
}
