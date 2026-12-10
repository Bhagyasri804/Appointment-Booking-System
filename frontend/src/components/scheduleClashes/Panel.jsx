import React, { useState } from 'react'
import './panel.css'
import { overlaps } from './logic.mjs'
export default function NewPanel({rows,onSelect}) {
  const pairs=overlaps(rows)
  return <section className="scheduleClashes"><h3>Confirmed booking overlap check</h3><p>Checks only bookings on this page with a known duration.</p>{pairs.length===0 ? <p>No overlaps detected in these records.</p> : <ul>{pairs.map(([a,b])=><li key={`${a.id}-${b.id}`}><button type="button" onClick={()=>onSelect(a)}>Booking #{a.id}</button> overlaps <button type="button" onClick={()=>onSelect(b)}>booking #{b.id}</button></li>)}</ul>}</section>
}
