import React from 'react'
import './panel.css'
import { missingDays } from './logic.mjs'
export default function Panel({rows,onAdd}) {
  const missing = missingDays(rows)
  return <section className="u06-scheduleGaps"><h3>Days without active working hours</h3><p>Days off are allowed. Add working hours only when you intend to accept bookings.</p>{missing.length ? missing.map(day=><button type="button" key={day} onClick={()=>onAdd(day)}>Add {day.toLowerCase()} hours</button>) : <p>All seven days have active hours.</p>}</section>
}
