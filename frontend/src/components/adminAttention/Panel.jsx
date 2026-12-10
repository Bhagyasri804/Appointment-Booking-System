import React from 'react'
import { attentionItems } from './logic.mjs'
import './panel.css'

export default function Panel({ stats, onOpen }) {
  const items = attentionItems(stats)
  return <section className="adminAttention-panel"><h3>Administrative attention</h3><p>Review outstanding bookings and inactive services. Inactive services may be intentionally disabled.</p>{items.length ? <ul>{items.map(item => <li key={item.tab}><button type="button" className="btn btn-outline" onClick={() => onOpen(item.tab)}>{item.label}: {item.count}</button></li>)}</ul> : <p>No items in these categories.</p>}</section>
}
