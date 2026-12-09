import React, { useState } from 'react'
import { upcoming } from './select.mjs'
import Summary from './Summary'
import Results from './Results'
import './panel.css'
export default function Panel({ rows, loading }) {
  const [expanded, setExpanded] = useState(false)
  const [query, setQuery] = useState('')
  const matches = upcoming(rows, query)
  return <section className="alertReview-panel" aria-label="Unread alert review">
    <h3>Unread alert review</h3>
    {loading ? <p role="status">Loading records…</p> : <>
      <label>Search unread alerts <input type="search" value={query} onChange={e => setQuery(e.target.value)} /></label>
      <Summary count={matches.length} />
      <button type="button" className="btn btn-outline" aria-expanded={expanded} onClick={() => setExpanded(value => !value)}>{expanded ? 'Hide details' : 'Show unread alerts'}</button>
      {expanded && <Results rows={matches} />}
    </>}
  </section>
}
