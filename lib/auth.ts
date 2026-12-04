import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

const secret = new TextEncoder().encode(process.env.JWT_SECRET || "development-only-change-this-secret-now");

export async function createSession(user: { id: string; name: string; role: "admin" | "troop"; unitCode?: string }) {
  const token = await new SignJWT(user).setProtectedHeader({ alg: "HS256" })
    .setIssuedAt().setExpirationTime("8h").sign(secret);
  cookies().set("army_session", token, {
    httpOnly: true, secure: process.env.NODE_ENV === "production",
    sameSite: "lax", path: "/", maxAge: 60 * 60 * 8
  });
}

export async function getSession() {
  const token = cookies().get("army_session")?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret);
    return payload as { id: string; name: string; role: "admin" | "troop"; unitCode?: string };
  } catch { return null; }
}

export function clearSession() {
  cookies().delete("army_session");
}
