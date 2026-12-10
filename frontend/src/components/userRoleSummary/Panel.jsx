import React, { useState } from 'react'
import './panel.css'
import { summarizeRoles } from './logic.mjs'
export default function NewPanel({rows,onRole}) {
  return <section className="userRoleSummary"><h3>Account distribution on this page</h3><ul>{summarizeRoles(rows).map(r=><li key={r.role}>{r.role==='UNKNOWN' ? r.role : <button type="button" onClick={()=>onRole(r.role)}>{r.role}</button>} — {r.active} active, {r.disabled} disabled{r.unknown ? `, ${r.unknown} unknown` : ''}</li>)}</ul><button type="button" onClick={()=>onRole('')}>Clear role filter</button></section>
}
