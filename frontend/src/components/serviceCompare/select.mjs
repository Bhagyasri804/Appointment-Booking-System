export function upcoming(rows, limit) {
  return rows.filter(row => row.price != null && Number.isFinite(Number(row.price)) && Number(row.price) <= limit)
    .sort((a,b) => Number(a.price) - Number(b.price))
}
