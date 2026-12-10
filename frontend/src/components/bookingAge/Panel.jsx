import React, { useState } from 'react'
import './panel.css'
import { overdue } from './logic.mjs'
export default function NewPanel({rows,onSelect}) {
  const [now,setNow]=useState(()=>Date.now())
  const matches=overdue(rows,now)
  return <section className="bookingAge"><h3>Past-due pending bookings</h3><p>{matches.length} pending bookings with a scheduled time before the last check (current page).</p><button type="button" onClick={()=>setNow(Date.now())}>Refresh check</button><ul>{matches.map(r=><li key={r.id}><button type="button" onClick={()=>onSelect(r)}>#{r.id} — {r.serviceName || r.title}</button> {new Date(r.appointmentTime).toLocaleString()}</li>)}</ul></section>
}
