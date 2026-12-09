export function summarize(rows) {
  const counts = new Map();
  let total = 0;
  for (const row of rows) {
    const status = row.status || 'Unknown';
    counts.set(status, (counts.get(status) || 0) + 1);
    if (status === 'COMPLETED' && row.price != null && Number.isFinite(Number(row.price))) total += Number(row.price);
  }
  return [`Completed service value: $${total.toFixed(2)}`, ...Array.from(counts, ([status, count]) => `${status}: ${count}`)];
}
