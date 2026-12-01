"use client";
import { useState } from "react";
import Link from "next/link";

export default function ResetPassword() {
  const [pw, setPw] = useState("");
  const [pw2, setPw2] = useState("");
  const [done, setDone] = useState(false);
  const err = pw.length > 0 && pw.length < 8 ? "Use at least 8 characters." : pw2.length > 0 && pw !== pw2 ? "Passwords do not match." : "";
  const ok = pw.length >= 8 && pw === pw2;
  return (
    <div className="px-4 md:px-8 pt-6 max-w-md mx-auto">
      <h1 className="text-2xl font-extrabold mb-1">Set a new password</h1>
      <p className="text-sm mb-4" style={{ color: "var(--mu)" }}>Choose a strong password you don&apos;t use anywhere else.</p>
      <div className="card p-5">
        {done ? (
          <p className="text-sm font-bold">Password updated. <Link href="/login" style={{ color: "var(--ac)" }}>Log in</Link></p>
        ) : (
          <>
            <label>New password</label>
            <input className="field" type="password" value={pw} onChange={(e) => setPw(e.target.value)} placeholder="At least 8 characters" />
            <label>Confirm password</label>
            <input className="field !mb-2" type="password" value={pw2} onChange={(e) => setPw2(e.target.value)} placeholder="Type it again" />
            <p className="text-xs mb-3" style={{ color: "#ff7a7a", minHeight: "1rem" }}>{err}</p>
            <button type="button" disabled={!ok} className="btn w-full text-center" style={{ opacity: ok ? 1 : 0.5 }} onClick={() => setDone(true)}>Update password</button>
            <p className="text-xs mt-3 text-center" style={{ color: "var(--mu)" }}>The real reset link works when accounts connect (Phase 4).</p>
          </>
        )}
      </div>
    </div>
  );
}
