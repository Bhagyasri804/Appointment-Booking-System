import React from 'react'
import { describe } from './format.mjs'
export default function Results({ rows }) {
  if (!rows.length) return <p role="status">No upcoming visits in the loaded page.</p>
  return <ol className="visitPlanner-results">{rows.map(row => <li key={row.id}>{describe(row)}</li>)}</ol>
}
