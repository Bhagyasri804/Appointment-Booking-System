import React, { useState } from 'react'
import './panel.css'
import { withinDuration } from './logic.mjs'
export default function NewPanel({rows}) {
  const [limit,setLimit]=useState(30)
  const matches=withinDuration(rows,limit)
  return <section className="serviceDuration"><h3>Find services that fit your time</h3><label>Maximum duration <select value={limit} onChange={e=>setLimit(Number(e.target.value))}>{[15,30,45,60,90,120].map(n=><option key={n} value={n}>{n} minutes</option>)}</select></label><p>{matches.length} matching services in the current results.</p><ul>{matches.map(r=><li key={r.id}>{r.name} — {r.durationMinutes} min</li>)}</ul></section>
}
