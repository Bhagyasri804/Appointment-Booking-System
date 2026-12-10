import React from 'react'
import { rankServices } from './logic.mjs'
import './panel.css'

export default function Panel({ rows }) {
  const [query, setQuery] = React.useState('')
  const [metric, setMetric] = React.useState('bookingCount')
  const ranked = rankServices(rows, query, metric)
  return <section className="serviceRanking-panel"><h3>Service performance ranking</h3><div className="controls"><input aria-label="Search services" placeholder="Search service" value={query} onChange={e => setQuery(e.target.value)}/><select aria-label="Ranking metric" value={metric} onChange={e => setMetric(e.target.value)}><option value="bookingCount">Bookings</option><option value="revenue">Revenue</option></select></div>{ranked.length ? <ol>{ranked.map((r,i) => <li key={`${r.serviceName}-${i}`}>{r.serviceName || 'Unnamed service'} — {Number(r.bookingCount || 0)} bookings · ${Number(r.revenue || 0).toFixed(2)}</li>)}</ol> : <p>No matching services.</p>}</section>
}
