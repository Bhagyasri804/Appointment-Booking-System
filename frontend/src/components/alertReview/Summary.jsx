import React from 'react'
export default function Summary({ count }) {
  return <p className="alertReview-summary" aria-live="polite"><strong>{count}</strong> matching unread notifications</p>
}
