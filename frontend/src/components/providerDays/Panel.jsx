import React, { useState } from 'react';
import { summarize, days } from './summary.mjs';
import './panel.css';

export default function Panel({ rows = [] }) {
  const [day, setDay] = useState('MONDAY');
  const results = summarize(rows, day);
  return (
    <section className="providerDays-panel" aria-label="Provider working-day finder">
      <h3>Provider working-day finder</h3>
      <p>Matches published weekly hours, not live booking slots.</p>
      <label>Working day <select value={day} onChange={e => setDay(e.target.value)}>{days.map(d => <option key={d}>{d}</option>)}</select></label>
      <div aria-live="polite">
        {results.length ? <ul>{results.map((line, index) => <li key={index}>{line}</li>)}</ul> : <p>No matching records.</p>}
      </div>
    </section>
  );
}
