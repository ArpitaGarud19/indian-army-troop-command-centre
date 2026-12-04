import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Troop Command Centre", description: "Secure administrative troop and task coordination dashboard" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
