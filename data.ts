export const units = [
  ["A","Alfa"],["B","Bravo"],["C","Charlie"],["D","Delta"],["E","Echo"],["F","Foxtrot"],
  ["G","Golf"],["H","Hotel"],["I","India"],["J","Juliett"],["K","Kilo"],["L","Lima"],
  ["M","Mike"],["N","November"],["O","Oscar"],["P","Papa"],["Q","Quebec"],["R","Romeo"],
  ["S","Sierra"],["T","Tango"],["U","Uniform"],["V","Victor"],["W","Whiskey"],["X","X-ray"],
  ["Y","Yankee"],["Z","Zulu"]
] as const;

export const demoTasks = [
  { id:"t1", unitCode:"A", title:"Morning physical training", category:"Training", date:"2026-12-04", startTime:"06:00", endTime:"07:00", status:"completed", priority:"normal", location:"Training Ground 01" },
  { id:"t2", unitCode:"A", title:"Equipment inventory review", category:"Administration", date:"2026-12-04", startTime:"09:00", endTime:"10:00", status:"in-progress", priority:"high", location:"Admin Block" },
  { id:"t3", unitCode:"B", title:"First-aid refresher", category:"Training", date:"2026-12-04", startTime:"10:00", endTime:"11:30", status:"completed", priority:"normal", location:"Training Hall" },
  { id:"t4", unitCode:"C", title:"Vehicle maintenance checklist", category:"Maintenance", date:"2026-12-04", startTime:"11:00", endTime:"12:00", status:"pending", priority:"high", location:"Motor Pool" },
  { id:"t5", unitCode:"D", title:"Daily documentation", category:"Administration", date:"2026-12-04", startTime:"15:00", endTime:"16:00", status:"pending", priority:"normal", location:"Admin Block" },
  { id:"t6", unitCode:"E", title:"Safety and wellness briefing", category:"Wellness", date:"2026-12-04", startTime:"13:00", endTime:"13:45", status:"overdue", priority:"high", location:"Briefing Room" },
  { id:"t7", unitCode:"F", title:"Communications equipment check", category:"Maintenance", date:"2026-12-04", startTime:"14:00", endTime:"14:45", status:"in-progress", priority:"normal", location:"Workshop" },
  { id:"t8", unitCode:"G", title:"Classroom learning session", category:"Training", date:"2026-12-04", startTime:"16:00", endTime:"17:00", status:"pending", priority:"low", location:"Training Hall" }
];
