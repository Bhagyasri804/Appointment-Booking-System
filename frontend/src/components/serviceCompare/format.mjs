export function describe(row) {
  const price = Number(row.price).toFixed(2)
  return `${row.name} · $${price} · ${row.durationMinutes ?? 'Unknown'} min · ${row.categoryName || 'General'}`
}
