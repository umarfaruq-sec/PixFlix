export type Movie = { id: number; title: string; poster: string | null; backdrop?: string | null; rating: number; year: string };
const names = ["The Pixel Heist", "Midnight Lagos", "Neon Harbor", "Last Train Home", "Echoes of Kano", "The Quiet Signal", "Blue Hour", "Desert Run", "Paper Kingdoms", "Afterglow", "Storm Chasers", "The Long Way"];
export const SAMPLE: Movie[] = names.map((title, i) => ({ id: i + 1, title, poster: null, backdrop: null, rating: 6.5 + ((i * 7) % 30) / 10, year: String(2018 + (i % 8)) }));
