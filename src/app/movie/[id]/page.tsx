/* eslint-disable @next/next/no-img-element */
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { movieDetail } from "@/lib/tmdb";
import { Row } from "@/components/Poster";
import SaveButton from "@/components/SaveButton";

async function MovieInner({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const n = parseInt(id);
  const m = Number.isFinite(n) ? await movieDetail(n) : null;
  if (!m) notFound();
  return (
    <div>
      <section className="relative m-4 md:m-8 rounded-2xl overflow-hidden text-white" style={{ background: m.backdrop ? `#000 url(${m.backdrop}) center/cover` : "var(--grad)" }}>
        <div className="absolute inset-0" style={{ background: "linear-gradient(to top,rgba(0,0,0,.9),rgba(0,0,0,.45))" }} />
        <div className="relative p-5 md:p-10 flex gap-5 flex-col md:flex-row">
          <div className="w-36 md:w-52 shrink-0 aspect-[2/3] rounded-xl overflow-hidden" style={{ background: "linear-gradient(160deg,var(--ac),var(--sf2))" }}>
            {m.poster && <img src={m.poster} alt={m.title} className="w-full h-full object-cover" />}
          </div>
          <div>
            <h1 className="text-3xl md:text-5xl font-extrabold">{m.title}</h1>
            {m.tagline && <p className="mt-1 italic opacity-80">{m.tagline}</p>}
            <p className="mt-2 text-sm opacity-90">{[m.year, m.runtime ? `${Math.floor(m.runtime / 60)}h ${m.runtime % 60}m` : "", m.genres.join(", ")].filter(Boolean).join("  •  ")}</p>
            <p className="mt-2 font-bold text-yellow-300">★ {m.rating.toFixed(1)} Pixel Score</p>
            <p className="mt-4 max-w-2xl text-sm md:text-base opacity-95">{m.overview || "No description yet."}</p>
            <div className="mt-5 flex gap-2 flex-wrap">
              {m.trailer && <a href="#trailer" className="btn" style={{ background: "#fff", color: "#111" }}>▶ Watch trailer</a>}
              <SaveButton movie={{ id: m.id, title: m.title, poster: m.poster, rating: m.rating, year: m.year }} />
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 md:px-8 mt-4 card mx-4 md:mx-8 p-4 text-sm">
        <b>Where to watch:</b> <span style={{ color: "var(--mu)" }}>Full-movie playback on Pixflix comes with the Watch Free player (Phase 5). We only play films we have rights to.</span>
      </section>

      {m.trailer && (
        <section id="trailer" className="px-4 md:px-8 mt-6">
          <h2 className="font-bold text-lg mb-2">Trailer</h2>
          <div className="aspect-video max-w-3xl rounded-xl overflow-hidden">
            <iframe className="w-full h-full" src={`https://www.youtube-nocookie.com/embed/${m.trailer}`} title={`${m.title} trailer`} allow="encrypted-media; picture-in-picture" allowFullScreen loading="lazy" />
          </div>
        </section>
      )}

      {m.cast.length > 0 && (
        <section className="mt-6">
          <h2 className="px-4 md:px-8 mb-2 font-bold text-lg">Cast</h2>
          <div className="flex gap-4 overflow-x-auto px-4 md:px-8 pb-2">
            {m.cast.map((c) => (
              <div key={c.id} className="w-20 shrink-0 text-center">
                <div className="w-20 h-20 rounded-full overflow-hidden" style={{ background: "var(--sf2)" }}>{c.photo && <img src={c.photo} alt={c.name} className="w-full h-full object-cover" />}</div>
                <p className="text-xs mt-1 font-semibold truncate">{c.name}</p>
                <p className="text-xs truncate" style={{ color: "var(--mu)" }}>{c.character}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {m.similar.length > 0 && <Row title="Similar movies" items={m.similar} />}
    </div>
  );
}

export default function MoviePage(props: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<div className="p-8" style={{ color: "var(--mu)" }}>Loading...</div>}>
      <MovieInner {...props} />
    </Suspense>
  );
}
