"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import SaveButton from "./SaveButton";
import type { Movie } from "@/lib/sample";

export default function HeroCarousel({ items }: { items: Movie[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % items.length), 6000);
    return () => clearInterval(t);
  }, [items.length]);
  const m = items[i];
  return (
    <section className="relative m-4 md:m-8 rounded-2xl overflow-hidden min-h-72 md:min-h-96 text-white flex items-end" style={{ background: m.backdrop ? `#000 url(${m.backdrop}) center/cover` : "var(--grad)" }}>
      <div className="absolute inset-0" style={{ background: "linear-gradient(to top,rgba(0,0,0,.85),rgba(0,0,0,.25) 60%,transparent)" }} />
      <div className="relative p-6 md:p-10 max-w-xl">
        <p className="text-xs font-bold tracking-widest opacity-80">TONIGHT&apos;S PICK</p>
        <h1 className="text-3xl md:text-5xl font-extrabold mt-1">{m.title}</h1>
        <p className="mt-2 text-sm opacity-80">★ {m.rating.toFixed(1)} Pixel Score{m.year ? `  •  ${m.year}` : ""}</p>
        <div className="mt-5 flex gap-2">
          <Link href={`/movie/${m.id}`} className="btn" style={{ background: "#fff", color: "#111" }}>▶ Play</Link>
          <SaveButton movie={m} />
        </div>
        <div className="mt-5 flex gap-2">
          {items.map((_, d) => (
            <button key={d} aria-label={`Slide ${d + 1}`} onClick={() => setI(d)} className="h-1.5 rounded-full" style={{ width: d === i ? 28 : 10, background: d === i ? "#fff" : "rgba(255,255,255,.4)" }} />
          ))}
        </div>
      </div>
    </section>
  );
}
