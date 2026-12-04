// Small dependency-free mission builder for WildCrew's public client.
const id=/^[a-z][a-z0-9-]{0,39}$/;
export function mission(objective,tasks,concurrency=1){
 if(typeof objective!=="string"||!objective.trim()||objective.length>4000)throw TypeError("invalid objective");
 if(!Array.isArray(tasks)||tasks.length<1||tasks.length>8)throw TypeError("1–8 tasks");
 if(!Number.isInteger(concurrency)||concurrency<1||concurrency>8)throw TypeError("invalid concurrency");
 const seen=new Set();
 const checked=tasks.map(t=>{
  if(!t||!id.test(t.id)||seen.has(t.id)||!id.test(t.agent)||typeof t.instruction!=="string"||!t.instruction.trim()||t.instruction.length>3000)throw TypeError("invalid task");
  seen.add(t.id);return {id:t.id,agent:t.agent,instruction:t.instruction};
 });
 return {objective,concurrency,tasks:checked};
}
