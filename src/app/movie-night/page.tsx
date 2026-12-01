import { Title } from "@/components/Poster";

export default function MovieNight() {
  return (
    <div>
      <Title sub="Friends join a room, swipe, and Pixflix shows what everyone liked.">Movie Night</Title>
      <div className="card mx-4 md:mx-8 p-6 max-w-md">
        <p className="text-sm" style={{ color: "var(--mu)" }}>Room code</p>
        <p className="text-2xl font-extrabold" style={{ color: "var(--ac)" }}>PIX-4821</p>
        <p className="mt-3 text-sm">Live rooms and swiping are built in Phase 7 (needs the database).</p>
        <button className="btn mt-4">Create a room</button>
      </div>
    </div>
  );
}
