import React from 'react'
import { describe } from './format.mjs'
export default function Results({ rows }) {
  if (!rows.length) return <p role="status">No loaded services within this budget.</p>
  return <ol className="serviceCompare-results">{rows.map(row => <li key={row.id}>{describe(row)}</li>)}</ol>
}
