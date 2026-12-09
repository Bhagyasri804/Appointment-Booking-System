import React, { useState } from 'react'
import { upcoming } from './select.mjs'
import Summary from './Summary'
import Results from './Results'
import './panel.css'
export default function Panel({ rows, loading }) {
  const [expanded, setExpanded] = useState(false)
  const [date, setDate] = useState(() => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}` })
  const matches = upcoming(rows, date)
  return <section className="dailyQueue-panel" aria-label="Daily queue">
    <h3>Daily queue</h3>
    {loading ? <p role="status">Loading records…</p> : <>
      <label>Queue date <input type="date" value={date} onChange={e => setDate(e.target.value)} /></label>
      <Summary count={matches.length} />
      <button type="button" className="btn btn-outline" aria-expanded={expanded} onClick={() => setExpanded(value => !value)}>{expanded ? 'Hide details' : 'Show daily queue'}</button>
      {expanded && <Results rows={matches} />}
    </>}
  </section>
}
