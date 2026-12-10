export function periodTotals(rows) {
 const counts = rows.reduce((sum,r)=>{ for(const key of Object.keys(sum)) { const n=Number(r[key]); if(Number.isFinite(n)&&n>=0) sum[key]+=n; } return sum; },{totalAppointments:0,completedAppointments:0,cancelledAppointments:0});
 return {...counts, completion: counts.totalAppointments ? 100*counts.completedAppointments/counts.totalAppointments : 0, cancellation: counts.totalAppointments ? 100*counts.cancelledAppointments/counts.totalAppointments : 0};
}
