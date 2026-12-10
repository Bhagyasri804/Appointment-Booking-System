import React,{useState} from 'react';
import {publicPreview} from './logic.mjs';
import './panel.css';
export default function ProviderPreview({data,editing}) {
 const [open,setOpen]=useState(false);
 const info=publicPreview(data);
 return <section className="providerPreview-panel"><h3>Public profile preview</h3><button type="button" aria-expanded={open} onClick={()=>setOpen(v=>!v)}>{open?'Hide preview':'Show preview'}</button>{open&&<article><p>{editing?'Unsaved draft preview':'Saved profile preview'}</p><h4>{info.name}</h4><strong>{info.specialty}</strong><p className="description">{info.description}</p></article>}</section>;
}
