import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "AIQUBIX-RIZZ | Workflow Studio", description: "Visual automation and AI agent orchestration by AIQUBIX." };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html>; }