import React from 'react'
import { describe } from './format.mjs'
export default function Results({ rows }) {
  if (!rows.length) return <p role="status">No matching unread alerts.</p>
  return <ol className="alertReview-results">{rows.map(row => <li key={row.id}>{describe(row)}</li>)}</ol>
}
