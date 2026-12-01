import { Suspense } from "react";
import Link from "next/link";
import { discover } from "@/lib/tmdb";
import { GENRES } from "@/lib/genres";
import { Grid, Title } from "@/components/Poster";

type P = { genre?: string; country?: string; sort?: string; page?: string };

async function BrowseInner({ searchParams }: { searchParams: Promise<P> }) {
  const sp = await searchParams;
  const sort = sp.sort === "top" || sp.sort === "new" ? sp.sort : "popular";
  const page = Math.min(Math.max(parseInt(sp.page ?? "1") || 1, 1), 20);
  const items = await discover({ genre: sp.genre, country: sp.country, sort, page });
  const href = (o: Partial<P>) => {
    const q = new URLSearchParams();
    const m = { ...sp, ...o };
    (["genre", "country", "sort", "page"] as const).forEach((k) => { if (m[k]) q.set(k, String(m[k])); });
    const s = q.toString();
    return s ? `/browse?${s}` : "/browse";
  };
  const name = sp.country === "NG" ? "Naija" : GENRES.find((g) => String(g.id) === sp.genre)?.name ?? "All movies";
  const all = !sp.genre && !sp.country;
  return (
    <div>
      <Title sub="Pick a genre, then sort the way you like.">Browse: {name}</Title>
      <div className="flex gap-2 px-4 md:px-8 mb-3 overflow-x-auto pb-1">
        <Link href={href({ genre: undefined, country: undefined, page: undefined })} className={`chip shrink-0 ${all ? "on" : ""}`}>All</Link>
        {GENRES.map((g) => <Link key={g.id} href={href({ genre: String(g.id), country: undefined, page: undefined })} className={`chip shrink-0 ${sp.genre === String(g.id) ? "on" : ""}`}>{g.name}</Link>)}
        <Link href={href({ country: "NG", genre: undefined, page: undefined })} className={`chip shrink-0 ${sp.country === "NG" ? "on" : ""}`}>Naija</Link>
      </div>
      <div className="flex gap-2 px-4 md:px-8 mb-5 items-center text-sm" style={{ color: "var(--mu)" }}>
        Sort:
        {([["popular", "Popular"], ["top", "Top rated"], ["new", "Newest"]] as const).map(([k, l]) => <Link key={k} href={href({ sort: k, page: undefined })} className={`chip ${sort === k ? "on" : ""}`}>{l}</Link>)}
      </div>
      {items.length ? <Grid items={items} /> : <p className="px-4 md:px-8" style={{ color: "var(--mu)" }}>No movies found.</p>}
      <div className="flex justify-center items-center gap-3 mt-8">
        {page > 1 && <Link href={href({ page: String(page - 1) })} className="btn btn-g">← Previous</Link>}
        <span className="text-sm" style={{ color: "var(--mu)" }}>Page {page}</span>
        {items.length >= 20 && <Link href={href({ page: String(page + 1) })} className="btn">Next →</Link>}
      </div>
    </div>
  );
}

export default function Browse(props: { searchParams: Promise<P> }) {
  return (
    <Suspense fallback={<Title>Browse</Title>}>
      <BrowseInner {...props} />
    </Suspense>
  );
}
