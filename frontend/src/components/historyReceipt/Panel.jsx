import React, { useState } from 'react'
import './panel.css'
import { downloadRecord } from './logic.mjs'
export default function NewPanel({rows}) {
  const completed = rows.filter(r => r.status === 'COMPLETED')
  const [id,setId] = useState('')
  const selected = completed.find(r => String(r.id) === id)
  return <section className="historyReceipt"><h3>Download completed appointment record</h3><p>Choose a completed booking from this page. This is not proof of payment.</p><label>Booking <select value={selected ? id : ''} onChange={e=>setId(e.target.value)}><option value="">Select booking</option>{completed.map(r=><option key={r.id} value={r.id}>#{r.id} — {r.serviceName || r.title}</option>)}</select></label><button type="button" disabled={!selected} onClick={()=>downloadRecord(selected)}>Download record</button></section>
}
