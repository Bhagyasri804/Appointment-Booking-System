import React from 'react';
import { summarize } from './summary.mjs';
import './panel.css';

export default function Panel({ rows = [] }) {
  
  const results = summarize(rows);
  return (
    <section className="weeklyHours-panel" aria-label="Weekly working hours">
      <h3>Weekly working hours</h3>
      <p>Configured working time, excluding valid breaks. Overlapping slots are counted once.</p>
      
      <div aria-live="polite">
        {results.length ? <ul>{results.map((line, index) => <li key={index}>{line}</li>)}</ul> : <p>No matching records.</p>}
      </div>
    </section>
  );
}
