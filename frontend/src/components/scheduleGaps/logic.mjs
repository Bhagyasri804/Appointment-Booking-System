export const days = ['MONDAY','TUESDAY','WEDNESDAY','THURSDAY','FRIDAY','SATURDAY','SUNDAY']
export function missingDays(rows) {
  return days.filter(day => !rows.some(r => r.dayOfWeek === day && r.active !== false && r.startTime && r.endTime && r.startTime < r.endTime))
}
