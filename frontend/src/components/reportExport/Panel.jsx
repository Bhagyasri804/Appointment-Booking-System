import React, { useState } from 'react'
import { monthlyCsv } from './logic.mjs'
import './panel.css'

export default function Panel({ rows }) {
  function download() {
    const url = URL.createObjectURL(new Blob([monthlyCsv(rows)], { type: 'text/csv;charset=utf-8' }))
    const a = document.createElement('a')
    a.href = url
    a.download = 'monthly-booking-report.csv'
    document.body.appendChild(a)
    a.click()
    a.remove()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }
  return <section className="reportExport-panel"><h3>Export monthly report</h3><p>{rows.length} monthly records available. No customer details included.</p><button type="button" className="btn btn-outline" disabled={!rows.length} onClick={download}>Download CSV</button></section>
}
