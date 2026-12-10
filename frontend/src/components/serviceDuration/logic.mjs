export function withinDuration(rows, limit) {
  return rows.filter(r=>{const n=Number(r.durationMinutes); return n>0 && Number.isFinite(n) && n<=limit}).sort((a,b)=>Number(a.durationMinutes)-Number(b.durationMinutes))
}
