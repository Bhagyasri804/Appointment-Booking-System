export function availableSlots(slots, period) {
  return slots.filter(s => {
    if (s.status !== 'AVAILABLE' || !/^\d{2}:\d{2}/.test(s.startTime || '')) return false
    const hour = Number(s.startTime.slice(0, 2))
    return period === 'all' || (period === 'morning' ? hour < 12 : hour >= 12)
  }).sort((a, b) => a.startTime.localeCompare(b.startTime))
}
