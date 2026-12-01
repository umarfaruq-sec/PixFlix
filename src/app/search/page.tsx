import { Suspense } from "react";
import { search } from "@/lib/tmdb";
import { Grid, Title } from "@/components/Poster";

async function SearchInner({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q = "" } = await searchParams;
  const items = await search(q);
  return (
    <div>
      <Title sub={q ? `${items.length} result(s)` : "Type something in the search bar."}>{q ? `Results for "${q}"` : "Search"}</Title>
      {items.length > 0 ? <Grid items={items} /> : q && <p className="px-4 md:px-8" style={{ color: "var(--mu)" }}>No movies found. Try another word.</p>}
    </div>
  );
}

export default function SearchPage(props: { searchParams: Promise<{ q?: string }> }) {
  return (
    <Suspense fallback={<Title>Search</Title>}>
      <SearchInner {...props} />
    </Suspense>
  );
}
