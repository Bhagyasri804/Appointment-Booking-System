export function overdue(rows, now=Date.now()) {
  return rows.filter(r=>r.status==='PENDING' && Number.isFinite(Date.parse(r.appointmentTime)) && Date.parse(r.appointmentTime)<now).sort((a,b)=>Date.parse(a.appointmentTime)-Date.parse(b.appointmentTime))
}
