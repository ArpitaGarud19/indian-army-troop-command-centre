"use client";
import { useState } from "react";
import { ShieldCheck } from "lucide-react";

export default function LoginForm() {
  const [mode,setMode] = useState<"admin"|"troop">("admin");
  const [name,setName] = useState("Command Admin");
  const [email,setEmail] = useState("admin@demo.local");
  const [password,setPassword] = useState("Demo@12345");
  const [unitCode,setUnitCode] = useState("A");
  const [error,setError] = useState("");
  const [busy,setBusy] = useState(false);
  async function submit(e:React.FormEvent) {
    e.preventDefault(); setBusy(true); setError("");
    const res = await fetch("/api/auth/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({mode,name,email,password,unitCode})});
    const data = await res.json(); setBusy(false);
    if (!res.ok) { setError(data.error || "Unable to sign in"); return; }
    window.location.href="/";
  }
  return <main className="login-wrap"><form className="login-card" onSubmit={submit}>
    <div className="login-brand"><div className="brand-mark" style={{background:"#405b3d",color:"white"}}><ShieldCheck size={22}/></div><div><b style={{fontSize:13,letterSpacing:1.3}}>TROOP COMMAND CENTRE</b><small>SECURE ADMINISTRATION PORTAL</small></div></div>
    <h1>Welcome back</h1><p>Sign in to manage schedules, unit activity and administrative task progress.</p>
    <div className="filters" style={{marginTop:18}}><button type="button" className={mode==="admin"?"primary-btn":"secondary-btn"} onClick={()=>setMode("admin")}>Admin access</button><button type="button" className={mode==="troop"?"primary-btn":"secondary-btn"} onClick={()=>setMode("troop")}>Troop access</button></div>
    {mode==="admin" ? <><div className="field"><label>Email</label><input type="email" value={email} onChange={e=>setEmail(e.target.value)} required/></div><div className="field"><label>Password</label><input type="password" value={password} onChange={e=>setPassword(e.target.value)} required/></div></> : <><div className="field"><label>Display name</label><input value={name} onChange={e=>setName(e.target.value)} required/></div><div className="field"><label>Unit</label><select value={unitCode} onChange={e=>setUnitCode(e.target.value)}>{["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"].map(x=><option key={x} value={x}>{x}</option>)}</select></div><div className="field"><label>Access code</label><input type="password" value={password} onChange={e=>setPassword(e.target.value)} required/></div></>}
    {error&&<div className="error">{error}</div>}<button className="primary-btn" style={{width:"100%",justifyContent:"center",padding:13,marginTop:8}} disabled={busy}>{busy?"Signing in…":"Sign in securely"}</button>
    <div className="notice" style={{marginTop:16}}>Demo access: Admin <b>admin@demo.local</b> / <b>Demo@12345</b>. Troop demo: choose a unit and use access code <b>Troop@12345</b>. Change these credentials before any real deployment.</div>
    <p style={{fontSize:10,marginTop:16}}>Prototype for administrative coordination using fictional sample data. Not an official Indian Army system.</p>
  </form></main>;
}
