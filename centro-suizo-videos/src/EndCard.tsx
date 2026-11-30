import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont } from "@remotion/fonts";
import { Bokeh, GoldLogo, TRANSITION, VideoData } from "./CentroSuizoVideo";

const cinzel = "Cinzel";
const montserrat = "Montserrat";
loadFont({ family: cinzel, url: staticFile("fonts/Cinzel-900.woff2"), weight: "900" });
loadFont({ family: montserrat, url: staticFile("fonts/Montserrat-800.woff2"), weight: "800" });
loadFont({ family: montserrat, url: staticFile("fonts/Montserrat-900.woff2"), weight: "900" });

const GOLD = "linear-gradient(180deg, #fff1bf 0%, #f3cd74 40%, #d29a3c 70%, #ffe29a 100%)";
const goldText: React.CSSProperties = {
  backgroundImage: GOLD,
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  color: "transparent",
  filter: "drop-shadow(0 4px 10px rgba(80,0,60,0.55)) drop-shadow(0 0 18px rgba(255,200,110,0.35))",
};

const rand = (i: number) => {
  const x = Math.sin(i * 91.7 + 17.3) * 43758.5453;
  return x - Math.floor(x);
};

const Background: React.FC<{ t: number }> = ({ t }) => (
  <AbsoluteFill>
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(circle at 50% 42%, #ff4fa3 0%, #d4258a 22%, #8e1677 45%, #4a0d5c 72%, #23062f 100%)",
      }}
    />
    {/* rotating light rays */}
    <div
      style={{
        position: "absolute",
        top: -500,
        left: -700,
        width: 2480,
        height: 2920,
        background:
          "repeating-conic-gradient(from 0deg at 50% 50%, rgba(255,210,240,0.16) 0deg 6deg, rgba(255,255,255,0) 6deg 15deg)",
        transform: `translateY(-260px) rotate(${t * 6}deg)`,
        maskImage: "radial-gradient(circle at 50% 50%, black 0%, rgba(0,0,0,0.6) 35%, transparent 70%)",
        WebkitMaskImage: "radial-gradient(circle at 50% 50%, black 0%, rgba(0,0,0,0.6) 35%, transparent 70%)",
        mixBlendMode: "screen",
      }}
    />
    <Bokeh t={t + 30} count={26} opacity={0.75} color="255,190,225" />
    <Sparkles t={t} />
    <Hearts t={t} />
  </AbsoluteFill>
);

const Star: React.FC<{ size: number; color: string }> = ({ size, color }) => (
  <svg width={size} height={size} viewBox="-10 -10 20 20">
    <path d="M0,-10 C1,-2 2,-1 10,0 C2,1 1,2 0,10 C-1,2 -2,1 -10,0 C-2,-1 -1,-2 0,-10Z" fill={color} />
  </svg>
);

const Sparkles: React.FC<{ t: number }> = ({ t }) => (
  <AbsoluteFill>
    {new Array(34).fill(0).map((_, i) => {
      const period = 1.4 + rand(i) * 1.8;
      const ph = ((t + rand(i + 4) * period) % period) / period;
      const s = Math.sin(ph * Math.PI);
      return (
        <div
          key={i}
          style={{
            position: "absolute",
            left: rand(i + 1) * 1040,
            top: rand(i + 2) * 1880,
            transform: `scale(${0.3 + s}) rotate(${ph * 90}deg)`,
            opacity: s,
          }}
        >
          <Star size={14 + rand(i + 3) * 22} color={i % 3 ? "#fff3cf" : "#ffd27a"} />
        </div>
      );
    })}
  </AbsoluteFill>
);

const Heart: React.FC<{ size: number; color: string }> = ({ size, color }) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <path d="M12 21s-7.5-4.6-10-9.2C0.4 8.6 2.3 4.5 6.2 4.5c2.3 0 3.8 1.3 4.8 2.8 1-1.5 2.5-2.8 4.8-2.8 3.9 0 5.8 4.1 4.2 7.3C19.5 16.4 12 21 12 21z" fill={color} />
  </svg>
);

const Hearts: React.FC<{ t: number }> = ({ t }) => (
  <AbsoluteFill>
    {new Array(16).fill(0).map((_, i) => {
      const speed = 55 + rand(i + 20) * 70;
      const y = 2000 - ((rand(i + 21) * 2100 + t * speed) % 2200);
      const x = rand(i + 22) * 1000 + 30 * Math.sin(t * 1.3 + i);
      return (
        <div
          key={i}
          style={{
            position: "absolute",
            left: x,
            top: y,
            opacity: 0.55 + 0.3 * Math.sin(t * 2 + i),
            transform: `rotate(${15 * Math.sin(t + i)}deg)`,
          }}
        >
          <Heart size={20 + rand(i + 23) * 26} color={i % 2 ? "#ffc2e2" : "#ffd36e"} />
        </div>
      );
    })}
  </AbsoluteFill>
);

const Pin: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" style={{ marginRight: 10 }}>
    <defs>
      <linearGradient id="pg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#fff1bf" />
        <stop offset="0.6" stopColor="#e9b45a" />
        <stop offset="1" stopColor="#c98b2e" />
      </linearGradient>
    </defs>
    <path d="M12 2C8 2 5 5.1 5 9c0 5.2 7 13 7 13s7-7.8 7-13c0-3.9-3-7-7-7zm0 9.6A2.6 2.6 0 1 1 12 6.4a2.6 2.6 0 0 1 0 5.2z" fill="url(#pg)" />
  </svg>
);

const Pop: React.FC<{ at: number; children: React.ReactNode; style?: React.CSSProperties; from?: number }> = ({
  at,
  children,
  style,
  from = 40,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - Math.round(at * fps), fps, config: { damping: 13, mass: 0.7 } });
  return (
    <div
      style={{
        opacity: interpolate(p, [0, 0.4], [0, 1], { extrapolateRight: "clamp" }),
        transform: `translateY(${(1 - p) * from}px) scale(${0.7 + 0.3 * p})`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

const Headline: React.FC<{ parts: string[]; t: number; start: number; hlAt: number; outAt: number }> = ({
  parts,
  t,
  start,
  hlAt,
  outAt,
}) => {
  const out = interpolate(t, [outAt, outAt + 0.45], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });
  if (out >= 1) return null;
  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        gap: 10,
        paddingLeft: 70,
        paddingRight: 70,
        textAlign: "center",
        opacity: 1 - out,
        transform: `translateY(${-out * 160}px) scale(${1 + out * 0.08})`,
        marginTop: -120,
      }}
    >
      {parts.map((p, i) => {
        const at = p.startsWith("^") ? hlAt : start + i * 0.32;
        if (p.startsWith("*"))
          return (
            <Pop key={i} at={at}>
              <div style={{ fontFamily: cinzel, fontWeight: 900, fontSize: 118, lineHeight: 1.05, ...goldText }}>
                {p.replace(/\*/g, "")}
              </div>
            </Pop>
          );
        if (p.startsWith("^")) {
          const glow = 0.6 + 0.4 * Math.sin(t * 4);
          return (
            <Pop key={i} at={at} from={80}>
              <div
                style={{
                  fontFamily: montserrat,
                  fontWeight: 900,
                  fontSize: 124,
                  lineHeight: 1.05,
                  ...goldText,
                  filter: `drop-shadow(0 6px 12px rgba(80,0,60,0.6)) drop-shadow(0 0 ${20 + 18 * glow}px rgba(255,205,120,${0.55 * glow}))`,
                }}
              >
                {p.slice(1)}
              </div>
            </Pop>
          );
        }
        return (
          <Pop key={i} at={at}>
            <div
              style={{
                fontFamily: montserrat,
                fontWeight: 800,
                fontSize: 74,
                color: "white",
                lineHeight: 1.12,
                textShadow: "0 4px 14px rgba(70,0,50,0.6)",
              }}
            >
              {p}
            </div>
          </Pop>
        );
      })}
    </AbsoluteFill>
  );
};

const Address: React.FC<{ at: number; city: string; lines: string[] }> = ({ at, city, lines }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
    <Pop at={at}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Pin size={66} />
        <span style={{ fontFamily: cinzel, fontWeight: 900, fontSize: 88, letterSpacing: 3, ...goldText }}>{city}</span>
      </div>
    </Pop>
    {lines.map((l, i) => (
      <Pop key={l} at={at + 0.35 + i * 0.5} from={24}>
        <div
          style={{
            fontFamily: montserrat,
            fontWeight: 800,
            fontSize: 52,
            color: "white",
            textShadow: "0 3px 12px rgba(70,0,50,0.7)",
          }}
        >
          {l}
        </div>
      </Pop>
    ))}
  </div>
);

export const EndCard: React.FC<{ v: VideoData }> = ({ v }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const voOffset = v.keepAudio ? TRANSITION : 0.75;
  const vo = v.vo ?? { visitanos: 3, iquique: 8, end: 10 };
  const hasHeadline = !!v.headline;
  const tAddr = voOffset + vo.visitanos;
  const tIq = voOffset + vo.iquique;
  const logoAt = hasHeadline ? Math.max(1.6, tAddr - 0.45) : 0.35;

  // Enter: card zooms from big + fades in over the transition.
  const enter = interpolate(t, [0, TRANSITION], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const flash = interpolate(t, [TRANSITION - 0.15, TRANSITION, TRANSITION + 0.35], [0, 0.85, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const logoP = spring({ frame: frame - Math.round(logoAt * fps), fps, config: { damping: 11, mass: 0.9 } });
  const shineX = interpolate(t, [logoAt + 0.4, logoAt + 1.4], [-30, 130], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const float = Math.sin(t * 1.6) * 8;
  const lineP = interpolate(t, [logoAt + 0.5, logoAt + 1.1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill style={{ opacity: enter, transform: `scale(${1.25 - 0.25 * enter})` }}>
      <Background t={t} />

      {hasHeadline ? (
        <Headline
          parts={v.headline!}
          t={t}
          start={voOffset + 0.05}
          hlAt={Math.min(voOffset + vo.visitanos * 0.62, logoAt - 1.1)}
          outAt={logoAt - 0.55}
        />
      ) : null}

      {/* Logo + addresses */}
      {t >= logoAt - 0.1 ? (
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingBottom: 60 }}>
          <div
            style={{
              position: "relative",
              transform: `translateY(${float}px) scale(${0.4 + 0.6 * logoP})`,
              opacity: interpolate(logoP, [0, 0.3], [0, 1], { extrapolateRight: "clamp" }),
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: -120,
                background: "radial-gradient(circle, rgba(255,210,130,0.45) 0%, rgba(255,210,130,0) 60%)",
                opacity: 0.7 + 0.3 * Math.sin(t * 2.4),
              }}
            />
            <GoldLogo
              width={700}
              style={{ position: "relative", filter: "drop-shadow(0 8px 18px rgba(60,0,50,0.6))" }}
            />
            {/* light sweep across the logo */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: `linear-gradient(110deg, rgba(255,255,255,0) ${shineX - 12}%, rgba(255,255,255,0.75) ${shineX}%, rgba(255,255,255,0) ${shineX + 12}%)`,
                WebkitMaskImage: `url(${staticFile("logo_white.png")})`,
                maskImage: `url(${staticFile("logo_white.png")})`,
                WebkitMaskSize: "100% 100%",
                maskSize: "100% 100%",
                mixBlendMode: "screen",
              }}
            />
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 22, marginTop: 34, opacity: lineP }}>
            <div style={{ width: 170 * lineP, height: 3, background: GOLD }} />
            <div
              style={{
                fontFamily: montserrat,
                fontWeight: 800,
                fontSize: 38,
                letterSpacing: 12,
                color: "#ffe6ad",
                textShadow: "0 2px 10px rgba(70,0,50,0.7)",
              }}
            >
              JOYERÍA
            </div>
            <div style={{ width: 170 * lineP, height: 3, background: GOLD }} />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 54, marginTop: 70 }}>
            <Address
              at={Math.max(tAddr + 0.15, logoAt + 0.6)}
              city="ARICA"
              lines={["Galería 18 de Septiembre, Local 3", "Arturo Prat 478"]}
            />
            <Address at={Math.max(tIq, logoAt + 1.8)} city="IQUIQUE" lines={["Almirante Latorre 708"]} />
          </div>
        </AbsoluteFill>
      ) : null}

      <AbsoluteFill style={{ backgroundColor: "#fff3dc", opacity: flash, mixBlendMode: "screen" }} />

      {/* SFX */}
      <Sequence from={Math.round((logoAt - 0.2) * fps)} name="Shimmer logo">
        <Audio src={staticFile("sfx/shimmer.mp3")} volume={0.45} />
      </Sequence>
      <Sequence from={Math.round(Math.max(tAddr + 0.15, logoAt + 0.6) * fps)} name="Pin Arica">
        <Audio src={staticFile("sfx/ding.mp3")} volume={0.35} />
      </Sequence>
      <Sequence from={Math.round(Math.max(tIq, logoAt + 1.8) * fps)} name="Pin Iquique">
        <Audio src={staticFile("sfx/ding.mp3")} volume={0.35} />
      </Sequence>
    </AbsoluteFill>
  );
};
