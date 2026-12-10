import React from 'react'
import './panel.css'
import { useState } from 'react'
import { specialties, matching } from './logic.mjs'
export default function Panel({rows,onSelect}) {
  const [specialty,setSpecialty] = useState('')
  const options = specialties(rows)
  const selected = options.includes(specialty) ? specialty : ''
  const results = matching(rows,selected)
  return <section className="u06-specialtyFilter"><h3>Browse by specialty</h3><label>Specialty <select value={selected} onChange={e=>setSpecialty(e.target.value)}><option value="">All specialties</option>{options.map(s=><option key={s}>{s}</option>)}</select></label><p>{results.length} matching providers</p>{selected && results.map(r=><button type="button" key={r.id} onClick={()=>onSelect(r)}>{r.fullName} — View hours</button>)}</section>
}
