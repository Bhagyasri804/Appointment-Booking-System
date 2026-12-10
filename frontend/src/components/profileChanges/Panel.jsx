import React from 'react'
import { changedFields } from './logic.mjs'
import './panel.css'

export default function Panel({ saved, draft, onReset, disabled }) {
  const changes = changedFields(saved, draft)
  return <section className="profileChanges-panel"><h3>Unsaved profile changes</h3><p role="status">{changes.length ? `Changed: ${changes.join(', ')}` : 'Your profile matches the saved information.'}</p><button type="button" className="btn btn-outline" disabled={disabled || !changes.length} onClick={onReset}>Discard changes</button></section>
}
