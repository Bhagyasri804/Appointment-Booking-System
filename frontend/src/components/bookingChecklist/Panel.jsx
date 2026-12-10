import React from 'react';
import {bookingSteps} from './logic.mjs';
import './panel.css';
export default function BookingChecklist(props) {
 const steps=bookingSteps(props), count=steps.filter(s=>s.done).length;
 return <section className="bookingChecklist-panel"><h3>Booking progress</h3><progress max={steps.length} value={count} aria-label="Booking progress"/><p>{count} of {steps.length} steps complete</p><ol>{steps.map(s=><li key={s.label}>{s.label} — {s.done?'Complete':'Required'}</li>)}</ol><p>{count===steps.length?'Review the booking details before submitting.':'Complete the remaining steps below.'}</p></section>;
}
