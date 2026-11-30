import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  interpolate,
  OffthreadVideo,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { EndCard } from "./EndCard";

export const FPS = 30;
export const TRANSITION = 0.5; // seconds the end card overlaps the main clip

export type VideoData = {
  id: string;
  title: string;
  duration: number;
  cut: number;
  beats: number[];
  keepAudio?: boolean;
  cta: string | null;
  headline: string[] | null;
  vo?: { visitanos: number; iquique: number; end: number };
};

// Where the end card starts (seconds) and how long it lasts.
export const endStart = (v: VideoData) => v.cut - TRANSITION;
export const voStart = (v: VideoData) => endStart(v) + 0.75;
export const totalSeconds = (v: VideoData) =>
  v.keepAudio ? v.duration + 0.6 : voStart(v) + (v.vo?.end ?? 10) + 2.4;

// Smooth "push" on every narration beat: quick ease-in, slow release.
const beatPunch = (t: number, beats: number[]) => {
  let s = 0;
  for (const b of beats) {
    const dt = t - b + 0.08;
    if (dt <= 0) continue;
    s += (1 - Math.exp(-dt * 14)) * Math.exp(-dt * 1.9);
  }
  return s;
};

const MainClip: React.FC<{ v: VideoData }> = ({ v }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const punch = beatPunch(t, v.beats);
  // Gentle continuous drift so nothing is ever static.
  const drift = 0.012 * Math.sin(t * 0.42);
  // Exit: zoom-through into the end card.
  const exit = interpolate(t, [v.cut - TRANSITION, v.cut], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });
  const scale = 1.03 + drift + 0.038 * punch + 0.35 * exit;
  const tx = 9 * Math.sin(t * 0.31);
  const ty = 7 * Math.cos(t * 0.27);
  const rot = 0.35 * Math.sin(t * 0.23);
  // Short brightness lift on each beat (feels like a light hit).
  const flash = v.beats.reduce((acc, b) => {
    const dt = t - b;
    return dt >= 0 && dt < 0.5 ? Math.max(acc, 1 - dt / 0.5) : acc;
  }, 0);
  return (
    <AbsoluteFill style={{ backgroundColor: "black", overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          transform: `translate(${tx}px, ${ty}px) scale(${scale}) rotate(${rot}deg)`,
          filter: `brightness(${1 + 0.06 * flash}) saturate(1.06) blur(${exit * 10}px)`,
          opacity: 1 - exit * 0.6,
        }}
      >
        <OffthreadVideo
          src={staticFile(`src/${v.id}.mp4`)}
          muted
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </AbsoluteFill>
      <ShineSweep t={t} beats={v.beats} />
      <Bokeh t={t} />
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(0,0,0,0) 62%, rgba(0,0,0,0.28) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};

// A soft diagonal light sweep on every other beat.
const ShineSweep: React.FC<{ t: number; beats: number[] }> = ({ t, beats }) => {
  const active = beats.filter((_, i) => i % 2 === 1).find((b) => t >= b && t < b + 0.9);
  if (active === undefined) return null;
  const p = (t - active) / 0.9;
  const x = interpolate(p, [0, 1], [-60, 160], { easing: Easing.inOut(Easing.quad) });
  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(115deg, rgba(255,240,200,0) ${x - 18}%, rgba(255,236,190,0.16) ${x}%, rgba(255,240,200,0) ${x + 18}%)`,
        mixBlendMode: "screen",
      }}
    />
  );
};

// Drifting golden bokeh particles (deterministic).
const rand = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
export const Bokeh: React.FC<{ t: number; count?: number; opacity?: number; color?: string }> = ({
  t,
  count = 18,
  opacity = 0.5,
  color = "255,214,140",
}) => (
  <AbsoluteFill style={{ mixBlendMode: "screen", pointerEvents: "none" }}>
    {new Array(count).fill(0).map((_, i) => {
      const size = 6 + rand(i) * 22;
      const speed = 20 + rand(i + 50) * 45;
      const x = rand(i + 7) * 1080 + 40 * Math.sin(t * 0.6 + i);
      const y = 1920 + 60 - ((rand(i + 3) * 2000 + t * speed) % 2100);
      const tw = 0.45 + 0.55 * Math.abs(Math.sin(t * (1.2 + rand(i + 9)) + i));
      return (
        <div
          key={i}
          style={{
            position: "absolute",
            left: x,
            top: y,
            width: size,
            height: size,
            borderRadius: "50%",
            background: `radial-gradient(circle, rgba(${color},${0.9 * opacity * tw}) 0%, rgba(${color},0) 70%)`,
          }}
        />
      );
    })}
  </AbsoluteFill>
);

export const CentroSuizoVideo: React.FC<{ v: VideoData }> = ({ v }) => {
  const { fps } = useVideoConfig();
  const es = Math.round(endStart(v) * fps);
  const cutF = Math.round(v.cut * fps);
  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      <Sequence durationInFrames={cutF} name="Video original">
        <MainClip v={v} />
      </Sequence>
      <Sequence from={es} name="Cierre Centro Suizo">
        <EndCard v={v} />
      </Sequence>

      {/* Original narration + music */}
      {v.keepAudio ? (
        <Audio src={staticFile(`src/${v.id}.mp4`)} name="Audio original" />
      ) : (
        <Audio
          src={staticFile(`src/${v.id}.mp4`)}
          name="Audio original"
          trimAfter={Math.round((v.cut + 0.7) * fps)}
          volume={(f) =>
            interpolate(f / fps, [v.cut - 0.15, v.cut + 0.7], [1, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          }
        />
      )}

      {/* Transition whoosh */}
      <Sequence from={Math.max(0, es - 6)} name="Whoosh">
        <Audio src={staticFile("sfx/whoosh.mp3")} volume={0.55} />
      </Sequence>

      {!v.keepAudio && v.cta ? (
        <>
          <Sequence from={es - 6} name="Música cierre">
            <Audio
              src={staticFile("sfx/music.mp3")}
              volume={(f) => {
                const total = (totalSeconds(v) - endStart(v)) * fps;
                return interpolate(f, [0, 20, total - 30, total], [0, 0.32, 0.32, 0], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                });
              }}
            />
          </Sequence>
          <Sequence from={Math.round(voStart(v) * fps)} name="Voz cierre">
            <Audio src={staticFile(`vo/vo_${v.id}.mp3`)} volume={1} />
          </Sequence>
        </>
      ) : null}
    </AbsoluteFill>
  );
};

export const GoldLogo: React.FC<{ width: number; style?: React.CSSProperties }> = ({ width, style }) => (
  <Img src={staticFile("logo_gold.png")} style={{ width, ...style }} />
);
