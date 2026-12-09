export function selectAlerts(items, query, mode) {
  const search = query.trim().toLowerCase()
  return items.filter(n => (mode === 'all' || (mode === 'unread' ? !n.read : n.read)) &&
    [n.title, n.message, n.type].some(value => String(value ?? '').toLowerCase().includes(search)))
}
