
"use client";

import Link from "next/link";
import { FormEvent, Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase-browser";
import { Sparkles, ArrowRight, Mail, Lock, ShieldCheck } from "lucide-react";

function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    setMessage("");

    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;

      router.replace(params.get("next") || "/");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to sign in.");
    } finally {
      setBusy(false);
    }
  }

  async function resetPassword() {
    if (!email) {
      setError("Enter your email address first.");
      return;
    }

    setBusy(true);
    setError("");
    setMessage("");

    try {
      const supabase = createClient();
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/login`,
      });

      if (error) throw error;
      setMessage("Password reset email sent. Check your inbox.");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not send reset email."
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="auth-shell">
      <section className="auth-aside">
        <Link href="/" className="auth-brand">
          <span><Sparkles size={18} /></span>
          career<span>pilot</span><sup>AI</sup>
        </Link>

        <div className="auth-quote">
          <div className="auth-eyebrow">YOUR NEXT CHAPTER STARTS HERE</div>
          <h1>Make your next move<br /><em>your best one yet.</em></h1>
          <p>
            A focused space for your career goals, your story, and everything
            you're working towards.
          </p>
          <div className="auth-proof">
            <ShieldCheck size={16} /> Your career workspace, all in one place.
          </div>
        </div>

        <div className="auth-footer">
          CAREERPILOT AI <span>·</span> BUILT FOR WHAT'S NEXT
        </div>
      </section>

      <section className="auth-main">
        <div className="auth-form-wrap">
          <div className="auth-mobile-brand">
            <span><Sparkles size={17} /></span> careerpilot<sup>AI</sup>
          </div>

          <div className="auth-eyebrow">WELCOME BACK</div>
          <h2>Sign in to your workspace</h2>
          <p className="auth-muted">Pick up where you left off.</p>

          <form onSubmit={submit}>
            <label>Email address</label>
            <div className="auth-input">
              <Mail size={17} />
              <input
                type="email"
                required
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <label>Password</label>
            <div className="auth-input">
              <Lock size={17} />
              <input
                type="password"
                required
                autoComplete="current-password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button
              type="button"
              className="forgot-link"
              onClick={resetPassword}
              disabled={busy}
            >
              Forgot password?
            </button>

            {error && <div className="auth-error">{error}</div>}
            {message && <div className="auth-success">{message}</div>}

            <button className="auth-submit" disabled={busy}>
              {busy ? "Please wait…" : "Sign in"} <ArrowRight size={16} />
            </button>
          </form>

          <div className="auth-switch">
            New to CareerPilot? <Link href="/signup">Create an account</Link>
          </div>

          <div className="auth-legal">
            By continuing, you agree to use CareerPilot responsibly. Never share
            your password or API keys.
          </div>
        </div>
      </section>
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <main className="auth-shell">
          <section className="auth-main">
            <div className="auth-form-wrap">Loading login...</div>
          </section>
        </main>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
