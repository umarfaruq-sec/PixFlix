"use client";
import { useEffect, useState, ReactNode } from "react";
import { COLORS, GRADIENTS } from "@/lib/themes";
import { Prefs, usePrefs } from "@/components/ThemeProvider";
import { Title } from "@/components/Poster";

function Section({ title, sub, children }: { title: string; sub?: string; children: ReactNode }) {
  return (
    <section className="card p-5">
      <h2 className="font-bold">{title}</h2>
      {sub && <p className="text-sm mb-3" style={{ color: "var(--mu)" }}>{sub}</p>}
      <div className={sub ? "" : "mt-3"}>{children}</div>
    </section>
  );
}
function Toggle({ label, k }: { label: string; k: keyof Prefs }) {
  const { prefs, set } = usePrefs();
  const on = Boolean(prefs[k]);
  return (
    <button onClick={() => set({ [k]: !on } as Partial<Prefs>)} className="w-full flex items-center justify-between py-2 text-sm" role="switch" aria-checked={on}>
      <span>{label}</span>
      <span className="w-11 h-6 rounded-full p-0.5 flex" style={{ background: on ? "var(--grad)" : "var(--sf2)", justifyContent: on ? "flex-end" : "flex-start" }}>
        <span className="w-5 h-5 rounded-full bg-white" />
      </span>
    </button>
  );
}
function Pick({ label, k, options }: { label: string; k: keyof Prefs; options: string[] }) {
  const { prefs, set } = usePrefs();
  return (
    <label className="block text-sm">
      {label}
      <select className="field" value={String(prefs[k])} onChange={(e) => set({ [k]: e.target.value } as Partial<Prefs>)}>
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </label>
  );
}

export default function Settings() {
  const { prefs, set, reset } = usePrefs();
  const [tmdb, setTmdb] = useState<boolean | null>(null);
  useEffect(() => { fetch("/api/status").then((r) => r.json()).then((j) => setTmdb(j.tmdb)).catch(() => setTmdb(null)); }, []);
  return (
    <div>
      <Title sub="Make Pixflix yours. Everything saves on this device.">Settings</Title>
      <div className="px-4 md:px-8 grid gap-4 max-w-3xl">
        <Section title="Profile">
          <div className="flex items-center gap-4">
            <span className="w-14 h-14 rounded-full grid place-items-center text-xl font-bold shrink-0" style={{ background: "var(--grad)", color: "var(--on-ac)" }}>{(prefs.name || "P").slice(0, 1).toUpperCase()}</span>
            <input className="field !m-0" placeholder="Your name" value={prefs.name} onChange={(e) => set({ name: e.target.value })} aria-label="Your name" />
          </div>
        </Section>

        <Section title="Colors" sub="Choose a gradient (primary + secondary), a single color, or make your own.">
          <div className="rounded-xl p-4 mb-4 flex items-center gap-3 flex-wrap" style={{ background: "var(--sf2)" }}>
            <span className="btn">Primary button</span><span className="chip on">Chip</span><span className="gtext font-black text-xl">PIXFLIX</span>
          </div>
          <p className="text-sm font-semibold mb-2">Gradient themes</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-4">
            {GRADIENTS.map((g) => (
              <button key={g.n} onClick={() => set({ accent: g.a, accent2: g.b })} className="h-14 rounded-xl text-xs font-bold text-white" style={{ background: `linear-gradient(120deg,${g.a},${g.b})`, border: prefs.accent === g.a && prefs.accent2 === g.b ? "3px solid var(--tx)" : "3px solid transparent" }}>{g.n}</button>
            ))}
          </div>
          <p className="text-sm font-semibold mb-2">Single colors</p>
          <div className="flex flex-wrap gap-3 mb-4">
            {COLORS.map((c) => (
              <button key={c.c} aria-label={c.n} title={c.n} onClick={() => set({ accent: c.c, accent2: c.c })} className="w-10 h-10 rounded-full" style={{ background: c.c, border: prefs.accent === c.c && prefs.accent2 === c.c ? "3px solid var(--tx)" : "3px solid transparent" }} />
            ))}
          </div>
          <div className="flex gap-6 text-sm flex-wrap">
            <label className="flex items-center gap-2">Primary <input type="color" value={prefs.accent} onChange={(e) => set({ accent: e.target.value })} /></label>
            <label className="flex items-center gap-2">Secondary <input type="color" value={prefs.accent2} onChange={(e) => set({ accent2: e.target.value })} /></label>
          </div>
        </Section>

        <Section title="Appearance">
          <p className="text-sm mb-2">Mode</p>
          <div className="flex gap-2 mb-4">{(["dark", "light", "auto"] as const).map((m) => <button key={m} onClick={() => set({ mode: m })} className={`chip capitalize ${prefs.mode === m ? "on" : ""}`}>{m}</button>)}</div>
          <p className="text-sm mb-2">Text size</p>
          <div className="flex gap-2 mb-2">{(["small", "normal", "large"] as const).map((m) => <button key={m} onClick={() => set({ textSize: m })} className={`chip capitalize ${prefs.textSize === m ? "on" : ""}`}>{m}</button>)}</div>
          <Toggle label="Reduce motion and animations" k="reduceMotion" />
        </Section>

        <Section title="Playback">
          <Pick label="Video quality" k="quality" options={["Auto", "High", "Medium", "Data saver"]} />
          <Toggle label="Autoplay next movie" k="autoplayNext" />
          <Toggle label="Autoplay trailers" k="autoplayTrailers" />
          <Toggle label="Subtitles on by default" k="subtitles" />
          <Toggle label="Data saver mode" k="dataSaver" />
        </Section>

        <Section title="Language and region">
          <Pick label="Language" k="language" options={["English", "Hausa", "Yoruba", "Igbo", "French", "Arabic"]} />
          <Pick label="Country" k="country" options={["Nigeria", "Ghana", "Kenya", "South Africa", "United Kingdom", "United States", "Canada", "India", "Other"]} />
        </Section>

        <Section title="Notifications">
          <Toggle label="New movies I might like" k="notifyNew" />
          <Toggle label="Movie Night invites from friends" k="notifyFriends" />
          <Toggle label="Email updates" k="notifyEmail" />
        </Section>

        <Section title="Privacy and safety">
          <Pick label="Age limit" k="ageLimit" options={["All ages", "13+", "16+", "18+"]} />
          <Toggle label="Hide spoilers in reviews" k="hideSpoilers" />
        </Section>

        <Section title="Data connection">
          <p className="text-sm">Movie data (TMDB): <b style={{ color: tmdb ? "#28be6e" : "#ff9f1c" }}>{tmdb === null ? "Checking..." : tmdb ? "Connected" : "Not connected (showing sample movies)"}</b></p>
        </Section>

        <Section title="Account" sub="Login connects in Phase 4.">
          <div className="flex gap-2 flex-wrap"><span className="btn btn-g">Change password</span><span className="btn btn-g">Log out</span></div>
        </Section>

        <button className="btn btn-g w-fit" onClick={reset}>Reset all settings</button>
      </div>
    </div>
  );
}
