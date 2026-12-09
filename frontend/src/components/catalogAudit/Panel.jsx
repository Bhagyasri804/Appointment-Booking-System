import React, { useState } from 'react';
import { summarize } from './summary.mjs';
import './panel.css';

export default function Panel({ rows = [] }) {
  const [activeOnly, setActiveOnly] = useState(true);
  const results = summarize(rows, activeOnly);
  return (
    <section className="catalogAudit-panel" aria-label="Catalog quality check">
      <h3>Catalog quality check</h3>
      <p>Flags incomplete details in the current page; does not change service records.</p>
      <label><input type="checkbox" checked={activeOnly} onChange={e => setActiveOnly(e.target.checked)} /> Active services only</label>
      <div aria-live="polite">
        {results.length ? <ul>{results.map((line, index) => <li key={index}>{line}</li>)}</ul> : <p>No matching records.</p>}
      </div>
    </section>
  );
}
