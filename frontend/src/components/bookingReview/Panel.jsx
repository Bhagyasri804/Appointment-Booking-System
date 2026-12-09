import React, { useState } from 'react'
import { upcoming } from './select.mjs'
import Summary from './Summary'
import Results from './Results'
import './panel.css'
export default function Panel({ rows, loading }) {
  const [expanded, setExpanded] = useState(false)
  const matches = upcoming(rows)
  return <section className="bookingReview-panel" aria-label="Booking review">
    <h3>Booking review</h3>
    {loading ? <p role="status">Loading records…</p> : <>
      
      <Summary count={matches.length} />
      <button type="button" className="btn btn-outline" aria-expanded={expanded} onClick={() => setExpanded(value => !value)}>{expanded ? 'Hide details' : 'Show review queue'}</button>
      {expanded && <Results rows={matches} />}
    </>}
  </section>
}
