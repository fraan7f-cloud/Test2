import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

// Source photo size (px). All positions below are in photo pixels.
const W = 941;
const H = 1672;
const LOGO = { x: 300, y: 690, w: 340, h: 215 };
const DIAMONDS = [
  { x: 700, y: 1176, size: 70, phase: 0 },
  { x: 390, y: 1418, size: 80, phase: 0.45 },
  { x: 390, y: 1519, size: 40, phase: 0.75 },
];

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const Glint: React.FC<{ size: number; o: number; rot: number }> = ({ size, o, rot }) => (
  <svg
    width={size}
    height={size}
    viewBox="-1 -1 2 2"
    style={{
      position: "absolute",
      left: -size / 2,
      top: -size / 2,
      opacity: o,
      transform: `rotate(${rot}deg) scale(${0.6 + o * 0.5})`,
      mixBlendMode: "screen",
      filter: "drop-shadow(0 0 6px rgba(255,250,235,0.9))",
    }}
  >
    <defs>
      <radialGradient id="g" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#fff" stopOpacity="1" />
        <stop offset="0.25" stopColor="#fffaf0" stopOpacity="0.6" />
        <stop offset="1" stopColor="#fffaf0" stopOpacity="0" />
      </radialGradient>
    </defs>
    <circle r="0.35" fill="url(#g)" />
    <path d="M0 -1 L0.05 -0.05 L1 0 L0.05 0.05 L0 1 L-0.05 0.05 L-1 0 L-0.05 -0.05 Z" fill="#fff" />
    <path
      d="M0 -0.55 L0.03 -0.03 L0.55 0 L0.03 0.03 L0 0.55 L-0.03 0.03 L-0.55 0 L-0.03 -0.03 Z"
      fill="#fff"
      transform="rotate(45)"
      opacity="0.7"
    />
  </svg>
);

export const BolsaFoto: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames, width, fps } = useVideoConfig();
  const t = frame / fps; // seconds
  const p = frame / durationInFrames;

  // slow camera push-in towards the bag/rings
  const zoom = interpolate(p, [0, 1], [1.025, 1.1], { easing: Easing.inOut(Easing.sin) });
  const driftY = interpolate(p, [0, 1], [10, -14]);
  const base = width / W;

  // light sweep across the gold-foil logo
  const sweep = interpolate(t, [0.4, 2.4], [20, 80], clamp);

  // warm light breathing over the scene
  const glow = 0.18 + Math.sin(t * 1.6) * 0.06;
  const lightX = interpolate(p, [0, 1], [8, 22]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#000", overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          transform: `translateY(${driftY}px) scale(${zoom})`,
          transformOrigin: "52% 58%",
        }}
      >
        <div
          style={{
            position: "absolute",
            width: W,
            height: H,
            transform: `scale(${base})`,
            transformOrigin: "0 0",
          }}
        >
          <Img src={staticFile("bolsa.png")} style={{ width: W, height: H, display: "block" }} />

          {/* light band travelling across the bag: a brightened copy of the photo
              revealed through a moving gradient, so only the gold foil visibly shines */}
          <Img
            src={staticFile("bolsa.png")}
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              width: W,
              height: H,
              filter: "brightness(1.9) saturate(1.15)",
              clipPath: `inset(${LOGO.y - 60}px ${W - LOGO.x - LOGO.w - 60}px ${H - LOGO.y - LOGO.h - 60}px ${LOGO.x - 60}px)`,
              maskImage: `linear-gradient(110deg, transparent ${sweep - 14}%, rgba(0,0,0,0.85) ${sweep}%, transparent ${sweep + 14}%)`,
              WebkitMaskImage: `linear-gradient(110deg, transparent ${sweep - 14}%, rgba(0,0,0,0.85) ${sweep}%, transparent ${sweep + 14}%)`,
            }}
          />

          {/* diamond twinkles */}
          {DIAMONDS.map((d, i) => {
            const ph = (t / 1.3 + d.phase) % 1;
            const o = Math.max(0, Math.sin(ph * Math.PI)) ** 4;
            return (
              <div key={i} style={{ position: "absolute", left: d.x, top: d.y }}>
                <Glint size={d.size} o={o} rot={t * 25 + i * 20} />
              </div>
            );
          })}
        </div>
      </AbsoluteFill>

      {/* soft moving warm light, like sun through a window */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 60% 40% at ${lightX}% 18%, rgba(255,214,160,${glow}) 0%, transparent 70%)`,
          mixBlendMode: "screen",
        }}
      />
    </AbsoluteFill>
  );
};
