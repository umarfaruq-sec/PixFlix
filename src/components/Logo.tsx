/* eslint-disable @next/next/no-img-element */
const G: Record<string, string[]> = {
  P: ["1111.", "1...1", "1...1", "1111.", "1....", "1....", "1...."],
  I: ["11111", "..1..", "..1..", "..1..", "..1..", "..1..", "11111"],
  X: ["1...1", "1...1", ".1.1.", "..1..", ".1.1.", "1...1", "1...1"],
  F: ["11111", "1....", "1....", "1111.", "1....", "1....", "1...."],
  L: ["1....", "1....", "1....", "1....", "1....", "1....", "11111"],
};
const CELL = 15, SIZE = 13, GAP = 18, LW = 5 * CELL + GAP, TOTAL = 7 * LW - GAP;

export function PixelWord({ height = 20 }: { height?: number }) {
  const rects: React.ReactNode[] = [];
  "PIXFLIX".split("").forEach((ch, i) => {
    G[ch].forEach((row, r) => row.split("").forEach((v, c) => {
      if (v === "1") rects.push(<rect key={`${i}-${r}-${c}`} x={i * LW + c * CELL} y={r * CELL} width={SIZE} height={SIZE} rx={2.6} fill={i < 3 ? "var(--tx)" : "url(#pxg)"} />);
    }));
  });
  return (
    <svg height={height} viewBox={`0 0 ${TOTAL} ${7 * CELL - 2}`} role="img" aria-label="Pixflix" style={{ width: "auto" }}>
      <defs>
        <linearGradient id="pxg" gradientUnits="userSpaceOnUse" x1={3 * LW} y1="0" x2={TOTAL} y2="0">
          <stop offset="0" style={{ stopColor: "var(--ac)" }} />
          <stop offset="1" style={{ stopColor: "var(--ac2)" }} />
        </linearGradient>
      </defs>
      {rects}
    </svg>
  );
}

export function LogoMark({ size = 32, animate = false }: { size?: number; animate?: boolean }) {
  return <img src="/logo-icon.svg" alt="" width={size} height={size} style={animate ? { animation: "pop .8s both" } : undefined} />;
}

export function Logo({ size = 32 }: { size?: number }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark size={size} />
      <PixelWord height={Math.round(size * 0.5)} />
    </span>
  );
}
