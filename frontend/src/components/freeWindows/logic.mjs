export function freeWindows(slots) {
  const minute = t => { const m = /^(\d{2}):(\d{2})(?::\d{2})?$/.exec(t || ''); return m && +m[1] < 24 && +m[2] < 60 ? +m[1]*60 + +m[2] : NaN; };
  const intervals = slots.filter(s => s.status === 'AVAILABLE').map(s => [minute(s.startTime),minute(s.endTime)]).filter(([a,b]) => Number.isFinite(a) && b > a).sort((a,b)=>a[0]-b[0]);
  const blocked = slots.filter(s => s.status !== 'AVAILABLE').map(s => [minute(s.startTime),minute(s.endTime)]).filter(([a,b]) => Number.isFinite(a) && b > a);
  let merged = [];
  for (const [a,b] of intervals) { const last = merged.at(-1); if(last && a <= last[1]) last[1] = Math.max(last[1],b); else merged.push([a,b]); }
  for (const [a,b] of blocked) merged = merged.flatMap(([x,y]) => b<=x || a>=y ? [[x,y]] : [[x,Math.min(a,y)],[Math.max(b,x),y]].filter(([s,e])=>e>s));
  return merged.map(([start,end])=>({start,end,duration:end-start}));
}
export const clock = n => `${String(Math.floor(n/60)).padStart(2,'0')}:${String(n%60).padStart(2,'0')}`;
