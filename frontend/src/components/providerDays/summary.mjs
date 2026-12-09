export const days = ['MONDAY','TUESDAY','WEDNESDAY','THURSDAY','FRIDAY','SATURDAY','SUNDAY'];
export function summarize(rows, day) {
  return rows.filter(p => (p.availabilities || []).some(a => a.dayOfWeek === day && a.active !== false)).map(p => p.fullName || 'Unnamed provider');
}
