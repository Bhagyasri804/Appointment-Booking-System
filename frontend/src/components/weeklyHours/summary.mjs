function minutes(value) {
  const match = /^(\d{2}):(\d{2})/.exec(value || '');
  if (!match || +match[1] > 23 || +match[2] > 59) return NaN;
  return +match[1] * 60 + +match[2];
}
export function summarize(rows) {
  const days = new Map();
  for (const slot of rows) {
    if (slot.active === false) continue;
    const start = minutes(slot.startTime), end = minutes(slot.endTime);
    if (!(end > start)) continue;
    const bs = minutes(slot.breakStartTime), be = minutes(slot.breakEndTime);
    const intervals = days.get(slot.dayOfWeek) || [];
    if (bs >= start && be <= end && be > bs) intervals.push([start, bs], [be, end]);
    else intervals.push([start, end]);
    days.set(slot.dayOfWeek, intervals);
  }
  let total = 0;
  const result = [];
  for (const [day, intervals] of days) {
    const covered = new Set();
    for (const [start,end] of intervals) for (let i=start;i<end;i++) covered.add(i);
    total += covered.size;
    result.push(`${day}: ${Math.floor(covered.size / 60)}h ${covered.size % 60}m`);
  }
  return [`Weekly total: ${Math.floor(total / 60)}h ${total % 60}m`, ...result];
}
