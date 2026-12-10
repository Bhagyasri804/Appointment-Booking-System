export function groups(rows) {
  const map = new Map()
  for (const row of rows) {
    const key = row.type || 'OTHER'
    if (!map.has(key)) map.set(key, [])
    map.get(key).push(row)
  }
  return [...map.entries()].sort(([a],[b])=>a.localeCompare(b))
}
