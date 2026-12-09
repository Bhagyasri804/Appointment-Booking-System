import React from 'react'
export default function Summary({ count }) {
  return <p className="visitPlanner-summary" aria-live="polite"><strong>{count}</strong> upcoming appointments on this page</p>
}
