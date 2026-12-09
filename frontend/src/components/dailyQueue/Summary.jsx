import React from 'react'
export default function Summary({ count }) {
  return <p className="dailyQueue-summary" aria-live="polite"><strong>{count}</strong> active bookings on selected day (loaded page)</p>
}
