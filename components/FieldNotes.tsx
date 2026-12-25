"use client";
import { useEffect, useState } from "react";
const tasks = [{id:"source",icon:"☼",text:"Open a primary source before adding a note",time:"Anytime"},{id:"names",icon:"▧",text:"Compare common and Latin names",time:"5 min"},{id:"shelf",icon:"♧",text:"Save a specimen to your shelf",time:"Today"}];
export function FieldNotes() {
  const [done,setDone] = useState<string[]>([]);
  useEffect(()=>{setDone(JSON.parse(localStorage.getItem("maomao-field-notes")||"[]"));},[]);
  function toggle(id:string){const next=done.includes(id)?done.filter(item=>item!==id):[...done,id];setDone(next);localStorage.setItem("maomao-field-notes",JSON.stringify(next));}
  return <div className="panel field-notes"><div className="panel-heading"><span className="panel-icon">✎</span><h3>Today’s field notes</h3></div>{tasks.map(task=><label className={"check-row "+(done.includes(task.id)?"checked":"")} key={task.id}><span className="note-symbol">{task.icon}</span><span className="check-copy">{task.text}</span><input type="checkbox" checked={done.includes(task.id)} onChange={()=>toggle(task.id)}/><span className="task-time">{task.time}</span></label>)}</div>;
}
