import React from 'react'
import './panel.css'
import { coverage } from './logic.mjs'
export default function Panel({rows,categories,onSelect}) {
  return <section className="u06-categoryCoverage"><h3>Category coverage</h3><p>Counts reflect the current loaded service page, not the entire catalog. Select a category to filter the catalog.</p>{coverage(rows,categories).map(c=><button type="button" key={c.id} onClick={()=>onSelect(c.id)}>{c.name} ({c.count} on page)</button>)}</section>
}
