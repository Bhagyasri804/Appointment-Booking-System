import React, {useState} from 'react';
import {freeWindows,clock} from './logic.mjs';
import './panel.css';
export default function FreeWindows({slots}) {
 const [minimum,setMinimum]=useState(30);
 const windows=freeWindows(slots).filter(w=>w.duration>=minimum);
 return <section className="freeWindows-panel"><h3>Continuous free windows</h3><label>Minimum duration <select value={minimum} onChange={e=>setMinimum(Number(e.target.value))}>{[15,30,45,60,90,120].map(n=><option key={n} value={n}>{n} minutes</option>)}</select></label>{windows.length ? <ul>{windows.map(w=><li key={w.start}>{clock(w.start)} – {clock(w.end)} ({w.duration} min)</li>)}</ul>:<p>No matching free windows.</p>}<p>Based on the displayed schedule, not a booking guarantee.</p></section>;
}
