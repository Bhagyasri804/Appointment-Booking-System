import React, { useState } from 'react'
import { availableSlots } from './logic.mjs'
import './panel.css'

export default function Panel({ slots, onSelect }) {
  const [period, setPeriod] = useState('all')
  const matches = availableSlots(slots, period)
  return <section className="slotFinder-panel"><h3>Find an open appointment</h3>
    <label>Time preference <select value={period} onChange={e => setPeriod(e.target.value)}><option value="all">Any time</option><option value="morning">Before noon</option><option value="later">Noon or later</option></select></label>
    <p>{matches.length} matching open slots.</p>
    {matches.length > 0 && <button type="button" className="btn btn-outline" onClick={() => onSelect(matches[0])}>Select earliest: {matches[0].startTime}</button>}
  </section>
}
