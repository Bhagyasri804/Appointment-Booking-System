import React from 'react'
import { workload } from './logic.mjs'
import './panel.css'

export default function Panel({ stats, onOpen }) {
  const data = workload(stats)
  return <section className="providerWorkload-panel"><h3>Appointment workload</h3><div className="controls"><span>Awaiting response: <strong>{data.pending}</strong></span><span>Confirmed: <strong>{data.confirmed}</strong></span><span>Total open: <strong>{data.open}</strong></span></div><p>Completion among closed bookings: {data.completion === null ? 'No closed bookings' : `${data.completion}%`}</p><button type="button" className="btn btn-outline" onClick={onOpen}>Review pending requests</button></section>
}
