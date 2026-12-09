import React, { useState } from 'react'
import { profileChecks } from './logic.mjs'
import './panel.css'

export default function Panel({ profile, onEdit, editing }) {
  const checks = profileChecks(profile)
  const count = checks.filter(c => c.complete).length
  return <section className="profileReadiness-panel"><h3>Public profile checklist</h3><progress aria-label="Profile fields completed" max={checks.length} value={count} /> <strong>{count} of {checks.length} filled</strong>
    <ul>{checks.map(c => <li key={c.key}>{c.label}: {c.complete ? 'Filled' : 'Missing'}</li>)}</ul>
    {count < checks.length && !editing && <button type="button" className="btn btn-outline" onClick={onEdit}>Update profile</button>}
  </section>
}
