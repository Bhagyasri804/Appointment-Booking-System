import React, { useState } from 'react'
import { selectAlerts } from './logic.mjs'
import './panel.css'

export default function Panel({ notifications, onRead }) {
  const [query, setQuery] = useState('')
  const [mode, setMode] = useState('unread')
  const matches = selectAlerts(notifications, query, mode)
  return <section className="providerInbox-panel">
    <h3>Find provider alerts</h3>
    <label>Search <input value={query} onChange={e => setQuery(e.target.value)} /></label>
    <label>Status <select value={mode} onChange={e => setMode(e.target.value)}><option value="all">All</option><option value="unread">Unread</option><option value="read">Read</option></select></label>
    <p aria-live="polite">{matches.length} matching alerts</p>
    <ul>{matches.map(n => <li key={n.id}><strong>{n.title}</strong> — {n.message} {!n.read && <button type="button" onClick={() => onRead(n.id)}>Mark read</button>}</li>)}</ul>
  </section>
}
