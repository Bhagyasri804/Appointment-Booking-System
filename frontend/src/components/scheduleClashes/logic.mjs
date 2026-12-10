export function overlaps(rows) {
  const slots = rows.filter(r=>r.status==='CONFIRMED').map(r=>({row:r,start:Date.parse(r.appointmentTime),duration:Number(r.serviceDurationMinutes ?? r.durationMinutes)})).filter(r=>Number.isFinite(r.start)&&r.duration>0&&Number.isFinite(r.duration)).sort((a,b)=>a.start-b.start)
  const pairs=[]
  for(let i=0;i<slots.length;i++) for(let j=i+1;j<slots.length;j++) {
    if(slots[j].start>=slots[i].start+slots[i].duration*60000) break
    pairs.push([slots[i].row,slots[j].row])
  }
  return pairs
}
