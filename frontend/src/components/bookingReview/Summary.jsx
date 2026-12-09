import React from 'react'
export default function Summary({ count }) {
  return <p className="bookingReview-summary" aria-live="polite"><strong>{count}</strong> bookings requiring review on this page</p>
}
