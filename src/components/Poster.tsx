/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import type { Movie } from "@/lib/sample";

export function Poster({ m, w = "w-28 md:w-40" }: { m: Movie; w?: string }) {
  return (
    <Link href={`/movie/${m.id}`} className={`block shrink-0 ${w}`}>
      <div className="relative aspect-[2/3] rounded-xl overflow-hidden" style={{ background: "linear-gradient(160deg,var(--ac),var(--sf2))" }}>
        {m.poster && <img src={m.poster} alt={m.title} className="w-full h-full object-cover" loading="lazy" />}
        <span className="absolute top-1 right-1 text-xs font-bold bg-black/70 text-yellow-300 rounded px-1.5">★ {m.rating.toFixed(1)}</span>
      </div>
      <p className="mt-1 text-sm truncate">{m.title}</p>
    </Link>
  );
}

export function Row({ title, items }: { title: string; items: Movie[] }) {
  return (
    <section className="mt-6">
      <h2 className="px-4 md:px-8 mb-2 font-bold text-lg">{title}</h2>
      <div className="flex gap-3 overflow-x-auto px-4 md:px-8 pb-2">{items.map((m) => <Poster key={m.id} m={m} />)}</div>
    </section>
  );
}

export function Grid({ items }: { items: Movie[] }) {
  return <div className="grid grid-cols-3 md:grid-cols-6 gap-3 px-4 md:px-8">{items.map((m) => <Poster key={m.id} m={m} w="w-full" />)}</div>;
}

export function Title({ children, sub }: { children: React.ReactNode; sub?: string }) {
  return (
    <div className="px-4 md:px-8 pt-4 pb-4">
      <h1 className="text-2xl md:text-3xl font-extrabold">{children}</h1>
      {sub && <p className="text-sm mt-1" style={{ color: "var(--mu)" }}>{sub}</p>}
    </div>
  );
}
