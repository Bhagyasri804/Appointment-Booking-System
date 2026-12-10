import React from 'react'
import './panel.css'
import { useState } from 'react'
import { groups } from './logic.mjs'
export default function Panel({rows,onRead}) {
  const [type,setType] = useState('')
  const items = groups(rows)
  const selected = items.find(([key])=>key===type)?.[1] || []
  return <section className="u06-notificationGroups"><h3>Notification categories</h3><label>Category <select value={type} onChange={e=>setType(e.target.value)}><option value="">Choose category</option>{items.map(([key,list])=><option value={key} key={key}>{key.replace(/_/g,' ')} ({list.filter(r=>!r.read).length} unread)</option>)}</select></label>{selected.map(r=><div key={r.id}><strong>{r.title}</strong><p>{r.message}</p>{!r.read && <button type="button" onClick={()=>onRead(r.id)}>Mark as read</button>}</div>)}</section>
}
