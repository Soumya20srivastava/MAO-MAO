"use client";
import { useEffect, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
export function BrewTimer() {
  const [minutes,setMinutes] = useState(5); const [seconds,setSeconds] = useState(300); const [running,setRunning] = useState(false);
  useEffect(()=>{if(!running)return;const timer=window.setInterval(()=>setSeconds(value=>{if(value<=1){window.clearInterval(timer);setRunning(false);return 0;}return value-1;}),1000);return()=>window.clearInterval(timer);},[running]);
  function choose(value:number){setMinutes(value);setSeconds(value*60);setRunning(false);}
  const display=String(Math.floor(seconds/60)).padStart(2,"0")+":"+String(seconds%60).padStart(2,"0");
  return <div className="panel timer-panel"><div className="panel-heading"><span className="panel-icon">◷</span><div><h3>Steep timer</h3><p>Set a personal timer · no recipe or dosage guidance</p></div></div><div className="timer-display" aria-live="polite">{display}</div><div className="timer-presets">{[3,5,10,15].map(value=><button key={value} className={minutes===value?"timer-preset selected":"timer-preset"} onClick={()=>choose(value)}>{value} min</button>)}</div><div className="timer-actions"><button className="button button-jade" onClick={()=>seconds===0?choose(minutes):setRunning(!running)}>{running?<Pause size={15}/>:<Play size={15}/>} {running?"Pause":seconds===0?"Start again":"Start timer"}</button><button className="icon-button" onClick={()=>choose(minutes)} aria-label="Reset timer"><RotateCcw size={16}/></button></div></div>;
}
