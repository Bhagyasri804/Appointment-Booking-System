import React, {useState} from 'react';
import {groupProviders} from './logic.mjs';
import './panel.css';
export default function HistoryProviders({rows, onSelect}) {
  const [key, setKey] = useState('');
  const groups = groupProviders(rows);
  const current = groups.find(g => g.key === key);
  return <section className="historyProviders-panel"><h3>Browse history by provider</h3><p>Appointments on this page only.</p><label>Provider <select value={current ? key : ''} onChange={e => setKey(e.target.value)}><option value="">Select provider</option>{groups.map(g => <option key={g.key} value={g.key}>{g.name} ({g.rows.length})</option>)}</select></label>{current && <ul>{current.rows.map(r => <li key={r.id}><button type="button" onClick={() => onSelect(r)}>{r.serviceName || r.title || 'Appointment'} — {r.status}</button></li>)}</ul>}</section>;
}
