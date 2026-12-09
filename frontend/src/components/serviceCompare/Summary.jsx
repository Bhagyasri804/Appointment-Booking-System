import React from 'react'
export default function Summary({ count }) {
  return <p className="serviceCompare-summary" aria-live="polite"><strong>{count}</strong> matching loaded services within budget</p>
}
