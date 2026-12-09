import React, { useState } from 'react';
import { summarize } from './summary.mjs';
import './panel.css';

export default function Panel({ rows = [] }) {
  const [mode, setMode] = useState('missing');
  const results = summarize(rows, mode);
  return (
    <section className="accountAudit-panel" aria-label="Account review">
      <h3>Account review</h3>
      <p>Review missing profile fields and disabled accounts on the current page.</p>
      <label>Review <select value={mode} onChange={e => setMode(e.target.value)}><option value="missing">Missing profile fields</option><option value="disabled">Disabled accounts</option></select></label>
      <div aria-live="polite">
        {results.length ? <ul>{results.map((line, index) => <li key={index}>{line}</li>)}</ul> : <p>No matching records.</p>}
      </div>
    </section>
  );
}
