import { useEffect, useMemo, useRef } from "react";

/*
  BurnEffect — burns whatever you put inside it.

  How it works (all on <canvas>, no images):
  • A "burn time" value is worked out for every pixel of the paper: pixels closer to
    the match (bottom-left) catch fire first, with noise so the edge is ragged.
  • Every frame we colour each pixel by how long it has been burning:
    scorched brown → white-yellow flame → orange → red → black char → gone.
  • The same data becomes a mask that makes the paper disappear.
  • Embers float up from the flame line.
*/

const PAD = 80; // extra room around the paper for embers
const SCALE = 0.8; // pixel field resolution (1 = full size; 0.8 = smooth + fast)

function makeNoise(gw, gh, seed) {
  let s = seed;
  const rand = () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
  const octave = (cell) => {
    const cw = Math.ceil(gw / cell) + 3;
    const ch = Math.ceil(gh / cell) + 3;
    const lat = Array.from({ length: cw * ch }, rand);
    return (x, y) => {
      const fx = x / cell;
      const fy = y / cell;
      const x0 = Math.floor(fx);
      const y0 = Math.floor(fy);
      const tx = fx - x0;
      const ty = fy - y0;
      const sx = tx * tx * (3 - 2 * tx);
      const sy = ty * ty * (3 - 2 * ty);
      const a = lat[y0 * cw + x0];
      const b = lat[y0 * cw + x0 + 1];
      const c = lat[(y0 + 1) * cw + x0];
      const d = lat[(y0 + 1) * cw + x0 + 1];
      return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
    };
  };
  const o = [octave(26), octave(10), octave(4)];
  return (x, y) => o[0](x, y) * 0.5 + o[1](x, y) * 0.3 + o[2](x, y) * 0.2;
}

export default function BurnEffect({ width, height, burning, duration = 3400, onComplete, children }) {
  const maskRef = useRef(null);
  const overlayRef = useRef(null);
  const doneRef = useRef(false);
  const completeRef = useRef(onComplete);
  completeRef.current = onComplete;

  const gw = Math.round(width * SCALE);
  const gh = Math.round(height * SCALE);

  // burn-time for every pixel
  const field = useMemo(() => {
    const T = new Float32Array(gw * gh);
    const noise = makeNoise(gw, gh, 20261207);
    const ix = gw * 0.26;
    const iy = gh * 1.02;
    const maxD = Math.hypot(Math.max(ix, gw - ix), iy);
    let min = Infinity;
    let max = -Infinity;
    for (let y = 0; y < gh; y++) {
      for (let x = 0; x < gw; x++) {
        const dist = Math.hypot(x - ix, y - iy) / maxD;
        const v = dist * 0.74 + noise(x, y) * 0.26;
        T[y * gw + x] = v;
        if (v < min) min = v;
        if (v > max) max = v;
      }
    }
    return { T, min, max };
  }, [gw, gh]);

  useEffect(() => {
    if (!burning) return;
    doneRef.current = false;

    const { T, min, max } = field;
    const overlay = overlayRef.current;
    const octx = overlay.getContext("2d");

    const fire = document.createElement("canvas");
    fire.width = gw;
    fire.height = gh;
    const fctx = fire.getContext("2d");
    const fireImg = fctx.createImageData(gw, gh);

    const mask = document.createElement("canvas");
    mask.width = gw;
    mask.height = gh;
    const mctx = mask.getContext("2d");
    const maskImg = mctx.createImageData(gw, gh);

    const pStart = min - 0.12;
    const pEnd = max + 0.16;
    const embers = [];
    const start = performance.now();
    let raf;
    let endAt = 0;

    const frame = (now) => {
      const t = Math.min((now - start) / duration, 1);
      const p = pStart + (pEnd - pStart) * (t * 0.92 + 0.08 * t * t);
      const fd = fireImg.data;
      const md = maskImg.data;

      for (let y = 0; y < gh; y++) {
        for (let x = 0; x < gw; x++) {
          const i = y * gw + x;
          const o = i * 4;
          const flick = 0.009 * Math.sin(now * 0.018 + x * 0.85 + y * 0.6);
          const d = p - T[i] + flick;

          let r = 0, g = 0, b = 0, a = 0, m = 255;
          if (d > -0.07) {
            if (d < 0) {
              const k = (d + 0.07) / 0.07; // scorch
              r = 70; g = 30; b = 8; a = 170 * k * k;
            } else if (d < 0.026) {
              const k = d / 0.026; // white-hot
              r = 255; g = 250 - k * 40; b = 200 - k * 130; a = 255;
            } else if (d < 0.056) {
              const k = (d - 0.026) / 0.03; // orange
              r = 255; g = 210 - k * 75; b = 70 - k * 40; a = 255;
            } else if (d < 0.092) {
              const k = (d - 0.056) / 0.036; // red embers
              r = 255 - k * 150; g = 135 - k * 115; b = 30 - k * 25; a = 255 - k * 50;
            } else if (d < 0.15) {
              const k = (d - 0.092) / 0.058; // black char fading
              r = 38; g = 14; b = 6; a = 205 * (1 - k);
            }
          }
          if (d < 0.03) m = 255;
          else if (d < 0.078) m = 255 * (1 - (d - 0.03) / 0.048);
          else m = 0;

          fd[o] = r; fd[o + 1] = g; fd[o + 2] = b; fd[o + 3] = a;
          md[o] = 0; md[o + 1] = 0; md[o + 2] = 0; md[o + 3] = m;
        }
      }
      fctx.putImageData(fireImg, 0, 0);
      mctx.putImageData(maskImg, 0, 0);

      // hide the paper where it has burned
      const url = `url(${mask.toDataURL("image/png")})`;
      const el = maskRef.current;
      if (el) {
        el.style.maskImage = url;
        el.style.webkitMaskImage = url;
        el.style.maskSize = "100% 100%";
        el.style.webkitMaskSize = "100% 100%";
      }

      // spawn embers along the flame line
      if (t < 1) {
        for (let n = 0; n < 60 && embers.length < 260; n++) {
          const rx = (Math.random() * gw) | 0;
          const ry = (Math.random() * gh) | 0;
          const dd = p - T[ry * gw + rx];
          if (dd > 0.004 && dd < 0.05 && Math.random() < 0.35) {
            embers.push({
              x: PAD + rx / SCALE,
              y: PAD + ry / SCALE,
              vx: (Math.random() - 0.5) * 0.9,
              vy: -(0.5 + Math.random() * 1.7),
              life: 1,
              decay: 0.008 + Math.random() * 0.016,
              size: 0.9 + Math.random() * 2.3,
              ph: Math.random() * 6.28,
            });
          }
        }
      }

      // draw: fire layer, then embers
      octx.clearRect(0, 0, overlay.width, overlay.height);
      octx.imageSmoothingEnabled = true;
      octx.drawImage(fire, PAD, PAD, width, height);

      octx.globalCompositeOperation = "lighter";
      for (let k = embers.length - 1; k >= 0; k--) {
        const e = embers[k];
        e.x += e.vx + Math.sin(now * 0.004 + e.ph) * 0.35;
        e.y += e.vy;
        e.vy *= 0.996;
        e.life -= e.decay;
        if (e.life <= 0) {
          embers.splice(k, 1);
          continue;
        }
        octx.beginPath();
        octx.fillStyle = `rgba(255, ${Math.round(110 + 110 * e.life)}, 50, ${e.life})`;
        octx.shadowColor = "rgba(255,140,40,0.95)";
        octx.shadowBlur = 9;
        octx.arc(e.x, e.y, e.size * (0.5 + e.life * 0.6), 0, Math.PI * 2);
        octx.fill();
      }
      octx.shadowBlur = 0;
      octx.globalCompositeOperation = "source-over";

      if (t >= 1 && !endAt) endAt = now;
      if (t >= 1 && (embers.length === 0 || now - endAt > 900)) {
        octx.clearRect(0, 0, overlay.width, overlay.height);
        if (!doneRef.current) {
          doneRef.current = true;
          completeRef.current?.();
        }
        return;
      }
      raf = requestAnimationFrame(frame);
    };

    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [burning, field, gw, gh, width, height, duration]);

  return (
    <div className="relative" style={{ width, height }}>
      <div ref={maskRef} style={{ width, height }}>
        {children}
      </div>
      <canvas
        ref={overlayRef}
        width={width + PAD * 2}
        height={height + PAD * 2}
        className="pointer-events-none absolute"
        style={{ left: -PAD, top: -PAD, width: width + PAD * 2, height: height + PAD * 2 }}
      />
    </div>
  );
}
