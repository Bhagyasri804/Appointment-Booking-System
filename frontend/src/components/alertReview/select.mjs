export function upcoming(rows, query) {
  const term = query.trim().toLowerCase()
  return rows.filter(row => !row.read && [row.title, row.message, row.type].some(value => String(value || '').toLowerCase().includes(term)))
    .sort((a,b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')))
}
