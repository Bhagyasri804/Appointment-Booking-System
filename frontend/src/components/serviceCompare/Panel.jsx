import React, { useState } from 'react'
import { upcoming } from './select.mjs'
import Summary from './Summary'
import Results from './Results'
import './panel.css'
export default function Panel({ rows, loading }) {
  const [expanded, setExpanded] = useState(false)
  const [budget, setBudget] = useState(100)
  const matches = upcoming(rows, budget)
  return <section className="serviceCompare-panel" aria-label="Service comparison">
    <h3>Service comparison</h3>
    {loading ? <p role="status">Loading records…</p> : <>
      <label>Maximum price ($) <input type="number" min="0" value={budget} onChange={e => setBudget(Math.max(0, Number(e.target.value)))} /></label>
      <Summary count={matches.length} />
      <button type="button" className="btn btn-outline" aria-expanded={expanded} onClick={() => setExpanded(value => !value)}>{expanded ? 'Hide details' : 'Show price comparison'}</button>
      {expanded && <Results rows={matches} />}
    </>}
  </section>
}
