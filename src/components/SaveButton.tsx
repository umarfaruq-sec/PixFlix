"use client";
import { useEffect, useState } from "react";
import type { Movie } from "@/lib/sample";

const KEY = "px-list";
const read = (): Movie[] => { try { return JSON.parse(localStorage.getItem(KEY) ?? "[]"); } catch { return []; } };

export default function SaveButton({ movie, className = "btn btn-g" }: { movie: Movie; className?: string }) {
  const [saved, setSaved] = useState(false);
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { setSaved(read().some((m) => m.id === movie.id)); }, [movie.id]);
  const toggle = () => {
    const list = read();
    const next = list.some((m) => m.id === movie.id) ? list.filter((m) => m.id !== movie.id) : [...list, movie];
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch {}
    setSaved(!saved);
  };
  return <button onClick={toggle} className={className}>{saved ? "✓ In My List" : "+ My List"}</button>;
}
