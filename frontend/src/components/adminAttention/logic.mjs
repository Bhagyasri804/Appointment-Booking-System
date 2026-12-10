export function attentionItems(stats) {
  const pending = Math.max(0, Number(stats.pendingAppointments) || 0)
  const inactive = Math.max(0, (Number(stats.totalServices) || 0) - (Number(stats.activeServices) || 0))
  return [{label:'Pending appointments', count:pending, tab:'appointments'}, {label:'Inactive services', count:inactive, tab:'services'}].filter(item => item.count > 0).sort((a,b) => b.count-a.count)
}
