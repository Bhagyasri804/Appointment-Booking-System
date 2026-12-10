import React from 'react'
import './panel.css'
import { calendarFile } from './logic.mjs'
export default function Panel({rows}) {
  const eligible = rows.filter(r => r.status === 'CONFIRMED' && calendarFile(r))
  function download(row) {
    const url = URL.createObjectURL(new Blob([calendarFile(row)], {type:'text/calendar;charset=utf-8'}))
    const link = document.createElement('a'); link.href = url; link.download = `appointment-${row.id}.ics`; link.click(); setTimeout(() => URL.revokeObjectURL(url), 1000)
  }
  return <section className="u06-visitCalendar"><h3>Export confirmed appointments</h3><p>Save a calendar event from this page. Calendar reminders are managed by your calendar app.</p>{eligible.length ? eligible.map(r => <button key={r.id} type="button" onClick={() => download(r)}>{r.serviceName || r.title || 'Appointment'} — {new Date(r.appointmentTime).toLocaleString()}</button>) : <p>No confirmed appointments with valid times.</p>}</section>
}
