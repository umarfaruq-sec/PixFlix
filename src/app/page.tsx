import Link from "next/link";
import { trending, popular, topRated, nollywood } from "@/lib/tmdb";
import { Poster, Row } from "@/components/Poster";
import HeroCarousel from "@/components/HeroCarousel";
import { GRADIENTS } from "@/lib/themes";
import { GENRES } from "@/lib/genres";


export default async function Home() {
  const [t, p, r, n] = await Promise.all([trending(), popular(), topRated(), nollywood()]);
  return (
    <div>
      <HeroCarousel items={t.slice(0, 5)} />
      <div className="flex gap-2 overflow-x-auto px-4 md:px-8">
        {["Funny", "Short", "Scary", "Naija", "Date night", "Family"].map((c) => <Link key={c} href="/mood" className="chip shrink-0">{c}</Link>)}
      </div>

      <Row title="Trending now" items={t} />

      <section className="mt-6">
        <h2 className="px-4 md:px-8 mb-2 font-bold text-lg">Top 10 this week</h2>
        <div className="flex gap-4 overflow-x-auto px-4 md:px-8 pb-2">
          {t.slice(0, 10).map((m, i) => (
            <div key={m.id} className="relative shrink-0 flex items-end">
              <span className="text-7xl md:text-8xl font-black leading-none -mr-3 z-10" style={{ color: "transparent", WebkitTextStroke: "2px var(--ac)" }}>{i + 1}</span>
              <Poster m={m} />
            </div>
          ))}
        </div>
      </section>

      <section className="mt-6">
        <h2 className="px-4 md:px-8 mb-2 font-bold text-lg">Browse by genre</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 px-4 md:px-8">
          {[...GENRES.slice(0, 7).map((g) => ({ name: g.name, href: `/browse?genre=${g.id}` })), { name: "Naija", href: "/browse?country=NG" }].map((g, i) => (
            <Link key={g.name} href={g.href} className="rounded-xl p-4 md:p-6 font-bold text-white text-center" style={{ background: `linear-gradient(120deg,${GRADIENTS[i].a},${GRADIENTS[i].b})` }}>{g.name}</Link>
          ))}
        </div>
      </section>

      <Row title="Popular" items={p} />
      <Row title="Top rated" items={r} />
      <Row title="Naija + African Cinema" items={n} />
    </div>
  );
}
