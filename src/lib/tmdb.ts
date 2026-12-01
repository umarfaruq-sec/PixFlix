import { Movie, SAMPLE } from "./sample";
export type { Movie };
export { SAMPLE };

type Raw = {
  id: number; title?: string; name?: string; poster_path?: string | null; backdrop_path?: string | null; vote_average?: number; release_date?: string;
  overview?: string; runtime?: number | null; tagline?: string; genres?: { id: number; name: string }[];
  credits?: { cast?: { id: number; name: string; character?: string; profile_path?: string | null }[] };
  videos?: { results?: { key: string; site: string; type: string }[] };
  similar?: { results?: Raw[] };
};
const IMG = "https://image.tmdb.org/t/p";

export type Detail = Movie & {
  overview: string; runtime: number | null; genres: string[]; tagline: string; trailer: string | null;
  cast: { id: number; name: string; character: string; photo: string | null }[]; similar: Movie[];
};

const map = (m: Raw): Movie => ({
  id: m.id,
  title: m.title ?? m.name ?? "Untitled",
  poster: m.poster_path ? `${IMG}/w342${m.poster_path}` : null,
  backdrop: m.backdrop_path ? `${IMG}/w1280${m.backdrop_path}` : null,
  rating: m.vote_average ?? 0,
  year: (m.release_date ?? "").slice(0, 4),
});

async function api<T>(path: string): Promise<T | null> {
  const token = process.env.TMDB_READ_TOKEN;
  if (!token) return null;
  try {
    const r = await fetch(`https://api.themoviedb.org/3${path}`, { headers: { Authorization: `Bearer ${token}` }, next: { revalidate: 3600 } });
    return r.ok ? ((await r.json()) as T) : null;
  } catch {
    return null;
  }
}

async function get(path: string, limit = 18): Promise<Movie[]> {
  const j = await api<{ results?: Raw[] }>(path);
  return j ? (j.results ?? []).slice(0, limit).map(map) : SAMPLE;
}

export const trending = () => get("/trending/movie/week");
export const popular = () => get("/movie/popular");
export const topRated = () => get("/movie/top_rated");
export const nollywood = () => get("/discover/movie?with_origin_country=NG&sort_by=popularity.desc");

export async function search(q: string): Promise<Movie[]> {
  const s = q.trim();
  if (!s) return [];
  if (!process.env.TMDB_READ_TOKEN) return SAMPLE.filter((m) => m.title.toLowerCase().includes(s.toLowerCase()));
  return get(`/search/movie?query=${encodeURIComponent(s)}`);
}

export async function discover(o: { genre?: string; country?: string; sort?: string; page?: number }): Promise<Movie[]> {
  const sort = o.sort === "top" ? "vote_average.desc&vote_count.gte=300" : o.sort === "new" ? "primary_release_date.desc&vote_count.gte=20" : "popularity.desc";
  let path = `/discover/movie?include_adult=false&sort_by=${sort}&page=${o.page ?? 1}`;
  if (o.genre) path += `&with_genres=${encodeURIComponent(o.genre)}`;
  if (o.country) path += `&with_origin_country=${encodeURIComponent(o.country)}`;
  return get(path, 20);
}

export async function movieDetail(id: number): Promise<Detail | null> {
  if (!process.env.TMDB_READ_TOKEN) {
    const m = SAMPLE.find((x) => x.id === id);
    return m ? { ...m, overview: "Sample movie. Connect your TMDB key to see the real story, cast and trailer here.", runtime: 110, genres: ["Drama"], tagline: "", trailer: null, cast: [], similar: SAMPLE.filter((x) => x.id !== id).slice(0, 8) } : null;
  }
  const j = await api<Raw>(`/movie/${id}?append_to_response=credits,videos,similar`);
  if (!j) return null;
  const yt = (j.videos?.results ?? []).filter((v) => v.site === "YouTube");
  const trailer = (yt.find((v) => v.type === "Trailer") ?? yt[0])?.key ?? null;
  return {
    ...map(j),
    overview: j.overview ?? "",
    runtime: j.runtime ?? null,
    genres: (j.genres ?? []).map((g) => g.name),
    tagline: j.tagline ?? "",
    trailer,
    cast: (j.credits?.cast ?? []).slice(0, 10).map((c) => ({ id: c.id, name: c.name, character: c.character ?? "", photo: c.profile_path ? `${IMG}/w185${c.profile_path}` : null })),
    similar: (j.similar?.results ?? []).slice(0, 12).map(map),
  };
}
