import React, { useState } from 'react'
import { capacity } from './logic.mjs'
import './panel.css'

export default function Panel({ slots }) {
  const data = capacity(slots)
  return <section className="calendarCapacity-panel">
    <h3>Daily slot utilization</h3>
    <p>{data.booked} booked / {data.available + data.booked} bookable slots</p>
    {data.utilization === null ? <p>No bookable slots.</p> : <><progress aria-label="Booked slot percentage" max={100} value={data.utilization} /> <strong>{data.utilization}%</strong></>}
    <p>{data.breaks} break slots · {data.other} other slots excluded. Based on slot counts, not duration.</p>
  </section>
}
