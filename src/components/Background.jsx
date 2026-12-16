import { useMemo } from "react";

const rnd = (a, b) => a + Math.random() * (b - a);

function Petal({ className = "", style }) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={style}>
      <defs>
        <linearGradient id="petalG" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e3f3ff" />
          <stop offset="1" stopColor="#4d8dff" />
        </linearGradient>
      </defs>
      <path d="M12 1.5C17 7 19 12.5 12 22.5C5 12.5 7 7 12 1.5Z" fill="url(#petalG)" />
    </svg>
  );
}

export default function Background() {
  const stars = useMemo(
    () =>
      Array.from({ length: 70 }, () => ({
        left: rnd(0, 100),
        top: rnd(0, 100),
        size: rnd(1, 2.6),
        dur: rnd(2.5, 6),
        delay: rnd(0, 6),
      })),
    []
  );

  const petals = useMemo(
    () =>
      Array.from({ length: 20 }, () => ({
        left: rnd(-5, 100),
        size: rnd(10, 22),
        dur: rnd(14, 26),
        delay: -rnd(0, 26),
        dx: `${rnd(-18, 18)}vw`,
        rot: `${rnd(180, 620)}deg`,
        o: rnd(0.35, 0.8),
      })),
    []
  );

  return (
    <div aria-hidden className="fixed inset-0 z-0 overflow-hidden bg-ink">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_-8%,#1f45c4_0%,#0b1b4d_38%,#040916_78%)]" />

      {/* soft aurora blobs */}
      <div
        className="absolute -left-[20%] top-[10%] h-[55vh] w-[70vw] rounded-full bg-royal/25 blur-[90px]"
        style={{ animation: "drift 18s ease-in-out infinite" }}
      />
      <div
        className="absolute -right-[25%] top-[45%] h-[50vh] w-[65vw] rounded-full bg-sky/15 blur-[100px]"
        style={{ animation: "drift 24s ease-in-out infinite reverse" }}
      />
      <div
        className="absolute bottom-[-15%] left-[10%] h-[40vh] w-[60vw] rounded-full bg-azure/20 blur-[90px]"
        style={{ animation: "drift 21s ease-in-out infinite" }}
      />

      {/* twinkling stars */}
      {stars.map((s, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-ice"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: s.size,
            height: s.size,
            animation: `twinkle ${s.dur}s ease-in-out ${s.delay}s infinite`,
            boxShadow: "0 0 6px rgba(140,202,255,.9)",
          }}
        />
      ))}

      {/* falling blue petals */}
      {petals.map((p, i) => (
        <Petal
          key={i}
          className="absolute top-0 will-change-transform"
          // eslint-disable-next-line react/no-unknown-property
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size,
            "--dx": p.dx,
            "--rot": p.rot,
            "--o": p.o,
            animation: `fall ${p.dur}s linear ${p.delay}s infinite`,
            opacity: 0,
          }}
        />
      ))}

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(2,5,15,.75)_100%)]" />
    </div>
  );
}
