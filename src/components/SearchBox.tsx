"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { Movie } from "@/lib/sample";

export default function SearchBox() {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [res, setRes] = useState<Movie[]>([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (q.trim().length < 2) { setRes([]); return; }
    const t = setTimeout(async () => {
      try {
        const r = await fetch(`/api/search?q=${encodeURIComponent(q)}`);
        setRes((await r.json()).slice(0, 6));
      } catch { setRes([]); }
    }, 300);
    return () => clearTimeout(t);
  }, [q]);

  const go = () => { if (q.trim()) { setOpen(false); router.push(`/search?q=${encodeURIComponent(q.trim())}`); } };

  return (
    <div className="relative w-full max-w-xl">
      <div className="flex items-center gap-2 rounded-full px-4 py-2" style={{ background: "var(--sf2)", border: "1px solid var(--bd)" }}>
        <span aria-hidden="true">🔍</span>
        <input
          value={q}
          onChange={(e) => { setQ(e.target.value); setOpen(true); }}
          onKeyDown={(e) => e.key === "Enter" && go()}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 150)}
          placeholder="Search movies, actors..."
          aria-label="Search"
          className="w-full bg-transparent outline-none text-sm"
        />
      </div>
      {open && res.length > 0 && (
        <ul className="absolute z-50 mt-2 w-full rounded-xl overflow-hidden card">
          {res.map((m) => (
            <li key={m.id}>
              <button className="w-full text-left px-4 py-2 text-sm flex justify-between hover:opacity-80" onMouseDown={() => router.push(`/search?q=${encodeURIComponent(m.title)}`)}>
                <span className="truncate">{m.title}</span>
                <span style={{ color: "var(--mu)" }}>{m.year}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
