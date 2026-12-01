"use client";
import { useEffect, useState } from "react";
import type { Movie } from "@/lib/sample";
import { Poster, Title } from "@/components/Poster";

export default function MyList() {
  const [list, setList] = useState<Movie[] | null>(null);
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { try { setList(JSON.parse(localStorage.getItem("px-list") ?? "[]")); } catch { setList([]); } }, []);
  const remove = (id: number) => {
    const next = (list ?? []).filter((m) => m.id !== id);
    setList(next);
    try { localStorage.setItem("px-list", JSON.stringify(next)); } catch {}
  };
  return (
    <div>
      <Title sub="Saved on this device. It syncs to your account once login is connected.">My List</Title>
      {list && list.length > 0 ? (
        <div className="grid grid-cols-3 md:grid-cols-6 gap-3 px-4 md:px-8">
          {list.map((m) => (
            <div key={m.id}>
              <Poster m={m} w="w-full" />
              <button className="text-xs mt-1" style={{ color: "var(--mu)" }} onClick={() => remove(m.id)}>Remove</button>
            </div>
          ))}
        </div>
      ) : (
        <div className="card mx-4 md:mx-8 p-8 text-center" style={{ color: "var(--mu)" }}>{list === null ? "Loading..." : "Nothing saved yet. Open a movie and tap + My List."}</div>
      )}
    </div>
  );
}
