import React from 'react'
import { filterVisits } from './logic.mjs'
import './panel.css'

export default function Panel({ rows, onOpen }) {
  const [query, setQuery] = React.useState('')
  const [status, setStatus] = React.useState('ALL')
  const matches = filterVisits(rows, query, status)
  return <section className="recentVisitSearch-panel"><h3>Find a recent visit</h3><p>Search the recent appointments loaded on this dashboard.</p><div className="controls"><input aria-label="Search visits" value={query} onChange={e => setQuery(e.target.value)} placeholder="Service, provider or ID"/><select aria-label="Visit status" value={status} onChange={e => setStatus(e.target.value)}>{['ALL','PENDING','CONFIRMED','COMPLETED','CANCELLED'].map(s => <option key={s}>{s}</option>)}</select></div><p>{matches.length} matching visits</p><ul>{matches.map(r => <li key={r.id}>{r.serviceName || r.title || 'Appointment'} — {r.providerName || 'Unassigned'} ({r.status})</li>)}</ul><button type="button" className="btn btn-outline" onClick={onOpen}>Manage appointments</button></section>
}
