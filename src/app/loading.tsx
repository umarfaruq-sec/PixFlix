import { LogoMark } from "@/components/Logo";

export default function Loading() {
  return (
    <div className="min-h-[60vh] grid place-items-center">
      <div className="flex flex-col items-center gap-3">
        <LogoMark size={56} animate />
        <div className="h-1 w-32 rounded-full overflow-hidden" style={{ background: "var(--sf2)" }}>
          <div className="h-full" style={{ background: "var(--grad)", animation: "load 1.2s ease-in-out infinite alternate" }} />
        </div>
      </div>
    </div>
  );
}
