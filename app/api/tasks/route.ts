import { NextRequest, NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { getDb } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { demoTasks } from "@/lib/data";

async function collection() {
  const db = await getDb();
  const col = db.collection("tasks");
  if (await col.countDocuments() === 0) await col.insertMany(demoTasks.map(t=>({...t,createdAt:new Date()})));
  return col;
}
export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({error:"Unauthorized"},{status:401});
  try {
    const col = await collection();
    const filter = session.role === "admin" ? {} : {unitCode:session.unitCode};
    const docs = await col.find(filter).sort({date:1,startTime:1}).toArray();
    const tasks = docs.map(d=>({...d,id:String(d._id),_id:undefined}));
    return NextResponse.json({tasks});
  } catch { return NextResponse.json({tasks:demoTasks.filter(t=>session.role==="admin"||t.unitCode===session.unitCode),source:"demo-fallback"}); }
}
export async function POST(req:NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({error:"Unauthorized"},{status:401});
  if (session.role !== "admin") return NextResponse.json({error:"Only administrators can assign tasks"},{status:403});
  try {
    const b=await req.json();
    if (!b.title||!b.unitCode||!b.date||!b.startTime||!b.endTime) return NextResponse.json({error:"Missing required fields"},{status:400});
    if (!/^[A-Z]$/.test(b.unitCode)||b.endTime<=b.startTime) return NextResponse.json({error:"Invalid unit or time range"},{status:400});
    const task={...b,status:"pending",id:new ObjectId().toString(),createdAt:new Date()};
    const col=await collection(); await col.insertOne({...task,_id:new ObjectId(task.id)});
    return NextResponse.json({task},{status:201});
  } catch { return NextResponse.json({error:"Could not create task"},{status:500}); }
}
export async function PATCH(req:NextRequest) {
  const session=await getSession();
  if(!session) return NextResponse.json({error:"Unauthorized"},{status:401});
  try {
    const {id,status}=await req.json();
    if(!["pending","in-progress","completed","overdue"].includes(status)) return NextResponse.json({error:"Invalid status"},{status:400});
    const col=await collection();
    const filter=session.role==="admin"?{_id:new ObjectId(id)}:{_id:new ObjectId(id),unitCode:session.unitCode};
    const result=await col.updateOne(filter,{$set:{status,updatedAt:new Date()}});
    if(!result.matchedCount) return NextResponse.json({error:"Task not found or not permitted"},{status:404});
    return NextResponse.json({ok:true});
  } catch { return NextResponse.json({error:"Could not update task"},{status:400}); }
}
