import React, { useState } from 'react';
import { summarize } from './summary.mjs';
import './panel.css';

export default function Panel({ rows = [] }) {
  const [status, setStatus] = useState('ALL');
  const statuses = [...new Set(rows.map(row => row.status).filter(Boolean))];
  const selected = rows.filter(row => status === 'ALL' || row.status === status);
  const results = summarize(selected);
  return (
    <section className="historyInsights-panel" aria-label="History breakdown">
      <h3>History breakdown</h3>
      <p>Visible history records only.</p>
      <label>Status <select value={status} onChange={e => setStatus(e.target.value)}><option value="ALL">All</option>{statuses.map(s => <option key={s}>{s}</option>)}</select></label>
      <div aria-live="polite">
        {results.length ? <ul>{results.map((line, index) => <li key={index}>{line}</li>)}</ul> : <p>No matching records.</p>}
      </div>
    </section>
  );
}
