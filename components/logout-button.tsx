"use client";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase-browser";
import { LogOut } from "lucide-react";

export default function LogoutButton() {
  const router = useRouter();
  async function logout() {
    try { const supabase = createClient(); await supabase.auth.signOut(); router.replace("/login"); router.refresh(); }
    catch { router.replace("/login"); }
  }
  return <button onClick={logout}><LogOut size={15}/>Sign out</button>;
}
