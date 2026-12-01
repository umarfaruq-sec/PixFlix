"use client";
import { useEffect, useState } from "react";
import { LogoMark, PixelWord } from "./Logo";

export default function Splash() {
  const [phase, setPhase] = useState<"show" | "fade" | "gone">("show");
  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem("px-splash") === "1"; } catch {}
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (seen) { setPhase("gone"); return; }
    const a = setTimeout(() => setPhase("fade"), 1800);
    const b = setTimeout(() => {
      setPhase("gone");
      try { sessionStorage.setItem("px-splash", "1"); } catch {}
    }, 2400);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, []);
  if (phase === "gone") return null;
  return (
    <div className="fixed inset-0 z-[100] grid place-items-center" style={{ background: "var(--bg)", opacity: phase === "fade" ? 0 : 1, transition: "opacity .6s" }}>
      <div className="flex flex-col items-center gap-5">
        <LogoMark size={96} animate />
        <div style={{ animation: "rise .6s .7s both" }}><PixelWord height={30} /></div>
        <p className="text-sm" style={{ color: "var(--mu)", animation: "rise .6s 1s both" }}>Stop scrolling. Start watching.</p>
        <div className="h-1 w-40 rounded-full overflow-hidden" style={{ background: "var(--sf2)" }}>
          <div className="h-full" style={{ background: "var(--grad)", animation: "load 1.8s ease-out both" }} />
        </div>
      </div>
    </div>
  );
}
