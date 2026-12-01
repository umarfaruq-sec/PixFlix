"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./Logo";
import SearchBox from "./SearchBox";
import { usePrefs } from "./ThemeProvider";

const NAV = [["Home", "/"], ["Browse", "/browse"], ["Watch Free", "/watch-free"], ["Mood Picker", "/mood"], ["Movie Night", "/movie-night"], ["My List", "/my-list"], ["Settings", "/settings"]];
const MOB = [["Home", "/"], ["Browse", "/browse"], ["Night", "/movie-night"], ["Me", "/settings"]];

export default function Shell({ children }: { children: React.ReactNode }) {
  const p = usePathname();
  const { prefs } = usePrefs();
  const on = (h: string) => (h === "/" ? p === "/" : p.startsWith(h));
  const initial = (prefs.name || "P").slice(0, 1).toUpperCase();
  return (
    <div className="min-h-screen">
      <aside className="hidden md:flex fixed inset-y-0 left-0 w-60 flex-col gap-1 p-4" style={{ background: "var(--sf)", borderRight: "1px solid var(--bd)" }}>
        <Link href="/" className="mb-5 mt-1"><Logo /></Link>
        {NAV.map(([t, h]) => (
          <Link key={h} href={h} className="rounded-xl px-3 py-2 text-sm font-semibold" style={on(h) ? { background: "var(--grad)", color: "var(--on-ac)" } : { color: "var(--mu)" }}>
            {t}
          </Link>
        ))}
        <div className="mt-auto flex flex-col gap-2">
          <Link href="/login" className="btn text-center">Log in</Link>
          <Link href="/signup" className="btn btn-g text-center">Sign up</Link>
        </div>
      </aside>

      <header className="hidden md:flex md:ml-60 sticky top-0 z-30 items-center justify-between gap-4 px-8 py-3" style={{ background: "var(--bg)" }}>
        <SearchBox />
        <Link href="/settings" aria-label="Profile and settings" className="w-9 h-9 rounded-full grid place-items-center font-bold" style={{ background: "var(--grad)", color: "var(--on-ac)" }}>{initial}</Link>
      </header>

      <header className="md:hidden sticky top-0 z-30 px-4 pt-3 pb-2 flex flex-col gap-3" style={{ background: "var(--bg)" }}>
        <div className="flex items-center justify-between">
          <Link href="/"><Logo size={26} /></Link>
          <Link href="/settings" aria-label="Profile and settings" className="w-8 h-8 rounded-full grid place-items-center text-sm font-bold" style={{ background: "var(--grad)", color: "var(--on-ac)" }}>{initial}</Link>
        </div>
        <SearchBox />
      </header>

      <main className="md:ml-60 pb-24 md:pb-8">
        {children}
        <footer className="px-4 md:px-8 mt-12 pt-6 text-sm" style={{ borderTop: "1px solid var(--bd)", color: "var(--mu)" }}>
          <div className="flex flex-wrap gap-x-6 gap-y-2 mb-3">
            {[["About", "about"], ["Help Centre", "help"], ["Contact", "contact"], ["Privacy", "privacy"], ["Terms", "terms"], ["Community guidelines", "guidelines"]].map(([l, h]) => <Link key={h} href={`/info/${h}`}>{l}</Link>)}
          </div>
          <p className="text-xs">&copy; Pixflix. This product uses the TMDB API but is not endorsed or certified by TMDB.</p>
        </footer>
      </main>

      <nav className="md:hidden fixed bottom-0 inset-x-0 z-30 flex justify-around py-3" style={{ background: "var(--sf)", borderTop: "1px solid var(--bd)", paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}>
        {MOB.map(([t, h]) => (
          <Link key={h} href={h} className="text-xs font-bold px-3" style={{ color: on(h) ? "var(--ac)" : "var(--mu)" }}>{t}</Link>
        ))}
      </nav>
    </div>
  );
}
