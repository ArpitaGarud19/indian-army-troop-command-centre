import { NextRequest, NextResponse } from "next/server";
import { createSession } from "@/lib/auth";
import { getDb } from "@/lib/db";
import bcrypt from "bcryptjs";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { mode, email, password, name, unitCode } = body;
    if (!password) return NextResponse.json({error:"Password required"},{status:400});
    if (mode === "troop") {
      if (password !== (process.env.TROOP_DEMO_PASSWORD || "Troop@12345")) return NextResponse.json({error:"Invalid troop access code"},{status:401});
      if (!/^[A-Z]$/.test(unitCode || "")) return NextResponse.json({error:"Select a valid unit"},{status:400});
      await createSession({id:`troop-${unitCode}`,name:String(name||`Unit ${unitCode}`).slice(0,60),role:"troop",unitCode});
      return NextResponse.json({ok:true});
    }
    const adminEmail = process.env.ADMIN_EMAIL || "admin@demo.local";
    const adminPassword = process.env.ADMIN_PASSWORD || "Demo@12345";
    let valid = email === adminEmail && password === adminPassword;
    try {
      const db = await getDb();
      const admin = await db.collection("users").findOne({email});
      if (admin?.passwordHash) valid = await bcrypt.compare(password,admin.passwordHash);
    } catch {}
    if (!valid) return NextResponse.json({error:"Invalid email or password"},{status:401});
    await createSession({id:"admin-demo",name:"Command Admin",role:"admin"});
    return NextResponse.json({ok:true});
  } catch { return NextResponse.json({error:"Sign-in service unavailable"},{status:500}); }
}
