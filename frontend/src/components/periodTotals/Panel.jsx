import React,{useState} from 'react';
import {periodTotals} from './logic.mjs';
import './panel.css';
export default function PeriodTotals({rows}) {
 const [excluded,setExcluded]=useState([]);
 const totals=periodTotals(rows.filter((_,i)=>!excluded.includes(i)));
 return <section className="periodTotals-panel"><h3>Selected month totals</h3><div className="choices">{rows.map((r,i)=><label key={i}><input type="checkbox" checked={!excluded.includes(i)} onChange={e=>setExcluded(old=>e.target.checked?old.filter(x=>x!==i):[...old,i])}/>{r.month}</label>)}</div><p>{totals.totalAppointments} bookings · {totals.completedAppointments} completed · {totals.cancelledAppointments} cancelled</p><p>Completion: {totals.completion.toFixed(1)}% · Cancellation: {totals.cancellation.toFixed(1)}%</p><button type="button" onClick={()=>setExcluded([])}>Select all months</button></section>;
}
