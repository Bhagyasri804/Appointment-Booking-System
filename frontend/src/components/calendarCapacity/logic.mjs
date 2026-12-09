export function capacity(slots) {
  const counts = { available: 0, booked: 0, breaks: 0, other: 0 }
  for (const slot of slots) {
    const key = { AVAILABLE: 'available', BOOKED: 'booked', BREAK: 'breaks' }[slot.status]
    counts[key || 'other']++
  }
  const usable = counts.available + counts.booked
  return { ...counts, utilization: usable ? Math.round(100 * counts.booked / usable) : null }
}
