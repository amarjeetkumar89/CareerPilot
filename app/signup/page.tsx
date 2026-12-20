"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase-browser";
import { Sparkles, ArrowRight, Mail, Lock, UserRound, ShieldCheck } from "lucide-react";

export default function SignupPage() {
  const router = useRouter();
  const [name,setName] = useState(""); const [email,setEmail] = useState("");
  const [password,setPassword] = useState(""); const [busy,setBusy] = useState(false);
  const [error,setError] = useState(""); const [message,setMessage] = useState("");

  async function submit(e: FormEvent) {
    e.preventDefault(); setBusy(true); setError(""); setMessage("");
    try {
      const supabase = createClient();
      const { data, error } = await supabase.auth.signUp({
        email, password,
        options: { data: { full_name: name }, emailRedirectTo: `${window.location.origin}/auth/callback` }
      });
      if (error) throw error;
      if (data.session) { router.replace("/"); router.refresh(); }
      else setMessage("Account created. Check your email and confirm your address before signing in.");
    } catch (err) { setError(err instanceof Error ? err.message : "Unable to create account."); }
    finally { setBusy(false); }
  }

  return <main className="auth-shell">
    <section className="auth-aside">
      <Link href="/" className="auth-brand"><span><Sparkles size={18}/></span>career<span>pilot</span><sup>AI</sup></Link>
      <div className="auth-quote"><div className="auth-eyebrow">A BETTER WAY FORWARD</div><h1>Your ambition deserves<br/><em>a plan that moves.</em></h1><p>Bring your career goals into focus and make progress, one thoughtful step at a time.</p><div className="auth-proof"><ShieldCheck size={16}/> Your account. Your career journey.</div></div>
      <div className="auth-footer">CAREERPILOT AI <span>·</span> BUILT FOR WHAT'S NEXT</div>
    </section>
    <section className="auth-main"><div className="auth-form-wrap">
      <div className="auth-mobile-brand"><span><Sparkles size={17}/></span> careerpilot<sup>AI</sup></div>
      <div className="auth-eyebrow">GET STARTED</div><h2>Create your account</h2><p className="auth-muted">Your next chapter begins with one small step.</p>
      <form onSubmit={submit}>
        <label>Full name</label><div className="auth-input"><UserRound size={17}/><input required autoComplete="name" placeholder="Your name" value={name} onChange={e=>setName(e.target.value)}/></div>
        <label>Email address</label><div className="auth-input"><Mail size={17}/><input type="email" required autoComplete="email" placeholder="you@example.com" value={email} onChange={e=>setEmail(e.target.value)}/></div>
        <label>Password</label><div className="auth-input"><Lock size={17}/><input type="password" required minLength={8} autoComplete="new-password" placeholder="At least 8 characters" value={password} onChange={e=>setPassword(e.target.value)}/></div>
        {error && <div className="auth-error">{error}</div>}{message && <div className="auth-success">{message}</div>}
        <button className="auth-submit" disabled={busy}>{busy?"Creating account…":"Create account"} <ArrowRight size={16}/></button>
      </form>
      <div className="auth-switch">Already have an account? <Link href="/login">Sign in</Link></div>
      <div className="auth-legal">By creating an account, you agree to use CareerPilot responsibly. Your profile data is private to your account.</div>
    </div></section>
  </main>;
}
