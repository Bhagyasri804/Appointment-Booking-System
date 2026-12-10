export function workload(stats) {
  const pending = Math.max(0, Number(stats.pendingAppointments) || 0)
  const confirmed = Math.max(0, Number(stats.confirmedAppointments) || 0)
  const completed = Math.max(0, Number(stats.completedAppointments) || 0)
  const cancelled = Math.max(0, Number(stats.cancelledAppointments) || 0)
  const closed = completed + cancelled
  return {pending, confirmed, open: pending + confirmed, completion: closed ? Math.round(completed / closed * 100) : null}
}
