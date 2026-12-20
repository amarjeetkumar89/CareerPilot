import type { Metadata } from "next";
import "./globals.css";
import "./auth.css";

export const metadata: Metadata = {
  title: "CareerPilot AI — Make your next move count",
  description: "Your AI-powered career workspace. Build a stronger resume, prepare for interviews, and move forward with clarity."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
