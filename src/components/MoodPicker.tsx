"use client";
import { useState } from "react";
import type { Movie } from "@/lib/sample";
import { Poster } from "./Poster";

const MOODS = ["Funny", "Dark", "Short", "Naija", "Mind-bending", "Romantic", "Scary", "Feel-good"];

export default function MoodPicker({ movies }: { movies: Movie[] }) {
  const [mood, setMood] = useState<string | null>(null);
  const [seed, setSeed] = useState(0);
  const key = (id: number) => (id * 31 + seed * 17 + (mood ? mood.length : 0)) % 13;
  const picks = mood ? [...movies].sort((a, b) => key(a.id) - key(b.id)).slice(0, 3) : [];
  return (
    <div className="px-4 md:px-8">
      <div className="flex flex-wrap gap-2">
        {MOODS.map((m) => (
          <button key={m} className={`chip ${mood === m ? "on" : ""}`} onClick={() => setMood(m)}>{m}</button>
        ))}
      </div>
      {mood && (
        <div className="mt-6">
          <h2 className="font-bold mb-3">Your 3 picks for &ldquo;{mood}&rdquo;</h2>
          <div className="flex gap-3">{picks.map((m) => <Poster key={m.id} m={m} w="w-1/3 md:w-40" />)}</div>
          <button className="btn btn-g mt-4" onClick={() => setSeed(seed + 1)}>Shuffle again</button>
          <p className="text-xs mt-3" style={{ color: "var(--mu)" }}>Smart matching by mood comes in a later phase. For now picks are shuffled from popular movies.</p>
        </div>
      )}
    </div>
  );
}
