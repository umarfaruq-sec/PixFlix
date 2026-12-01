"use client";
import { useState } from "react";
import Link from "next/link";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const ok = /^\S+@\S+\.\S+$/.test(email);
  return (
    <div className="px-4 md:px-8 pt-6 max-w-md mx-auto">
      <h1 className="text-2xl font-extrabold mb-1">Forgot your password?</h1>
      <p className="text-sm mb-4" style={{ color: "var(--mu)" }}>Enter your email and we&apos;ll send you a link to set a new one.</p>
      <div className="card p-5">
        {sent ? (
          <div className="text-sm">
            <p className="font-bold mb-2">Check your email</p>
            <p style={{ color: "var(--mu)" }}>If an account exists for {email}, a reset link is on its way. It may take a few minutes. Check spam too.</p>
            <p className="text-xs mt-3" style={{ color: "var(--mu)" }}>Real emails start working when accounts connect (Phase 4).</p>
          </div>
        ) : (
          <>
            <label>Email</label>
            <input className="field" type="email" placeholder="you@email.com" value={email} onChange={(e) => setEmail(e.target.value)} />
            <button type="button" disabled={!ok} className="btn w-full text-center" style={{ opacity: ok ? 1 : 0.5 }} onClick={() => setSent(true)}>Send reset link</button>
          </>
        )}
        <p className="text-sm mt-4 text-center"><Link href="/login" style={{ color: "var(--ac)" }}>Back to log in</Link></p>
      </div>
    </div>
  );
}
