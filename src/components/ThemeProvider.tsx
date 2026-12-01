"use client";
import { createContext, useContext, useEffect, useState, ReactNode } from "react";

export type Prefs = {
  name: string; accent: string; accent2: string; mode: "dark" | "light" | "auto"; textSize: "small" | "normal" | "large"; reduceMotion: boolean;
  language: string; country: string; quality: string; autoplayNext: boolean; autoplayTrailers: boolean; subtitles: boolean; dataSaver: boolean;
  notifyNew: boolean; notifyFriends: boolean; notifyEmail: boolean; ageLimit: string; hideSpoilers: boolean;
};
export const DEFAULTS: Prefs = {
  name: "", accent: "#2563eb", accent2: "#22d3ee", mode: "dark", textSize: "normal", reduceMotion: false,
  language: "English", country: "Nigeria", quality: "Auto", autoplayNext: true, autoplayTrailers: true, subtitles: false, dataSaver: false,
  notifyNew: true, notifyFriends: true, notifyEmail: false, ageLimit: "All ages", hideSpoilers: true,
};
type Ctx = { prefs: Prefs; set: (p: Partial<Prefs>) => void; reset: () => void };
const ThemeCtx = createContext<Ctx>({ prefs: DEFAULTS, set: () => {}, reset: () => {} });
export const usePrefs = () => useContext(ThemeCtx);

function onColor(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  const lum = 0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255);
  return lum > 160 ? "#111111" : "#ffffff";
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [prefs, setPrefs] = useState<Prefs>(DEFAULTS);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("px-prefs2");
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (raw) setPrefs({ ...DEFAULTS, ...JSON.parse(raw) });
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--ac", prefs.accent);
    root.style.setProperty("--ac2", prefs.accent2);
    root.style.setProperty("--on-ac", onColor(prefs.accent));
    const light = prefs.mode === "light" || (prefs.mode === "auto" && window.matchMedia("(prefers-color-scheme: light)").matches);
    root.dataset.theme = light ? "light" : "dark";
    root.dataset.motion = prefs.reduceMotion ? "reduce" : "full";
    root.style.fontSize = prefs.textSize === "small" ? "14px" : prefs.textSize === "large" ? "18px" : "16px";
    if (ready) { try { localStorage.setItem("px-prefs2", JSON.stringify(prefs)); } catch {} }
  }, [prefs, ready]);

  return (
    <ThemeCtx.Provider value={{ prefs, set: (p) => setPrefs((v) => ({ ...v, ...p })), reset: () => setPrefs(DEFAULTS) }}>
      {children}
    </ThemeCtx.Provider>
  );
}
