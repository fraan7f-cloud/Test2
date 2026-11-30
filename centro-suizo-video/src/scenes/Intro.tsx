import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { DiamondMark, GOLD, GOLD_LIGHT, INK, Wordmark, montserrat } from "../brand";

export const Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const draw = interpolate(frame, [4, 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const wordOpacity = interpolate(frame, [22, 46], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const wordBlur = interpolate(frame, [22, 46], [10, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const tagOpacity = interpolate(frame, [42, 60], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const zoom = interpolate(frame, [0, durationInFrames], [1.06, 1], {
    easing: Easing.out(Easing.quad),
  });
  // light sweep across the wordmark
  const sweep = interpolate(frame, [38, 75], [-60, 160], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const lineW = interpolate(frame, [44, 70], [0, 220], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill
      name="Intro"
      style={{
        background: `radial-gradient(ellipse at 50% 46%, #2a2118 0%, #120f0c 45%, ${INK} 80%)`,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          transform: `scale(${zoom})`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 26,
        }}
      >
        <DiamondMark size={230} color={GOLD_LIGHT} strokeWidth={2.4} draw={draw} />
        <div
          style={{
            opacity: wordOpacity,
            filter: `blur(${wordBlur}px)`,
            position: "relative",
            WebkitMaskImage: `linear-gradient(100deg, rgba(0,0,0,0.75) ${sweep - 30}%, #000 ${sweep}%, rgba(0,0,0,0.75) ${sweep + 30}%)`,
          }}
        >
          <Wordmark size={104} color={GOLD_LIGHT} />
        </div>
        <div
          style={{
            height: 1,
            width: lineW,
            background: `linear-gradient(90deg, transparent, ${GOLD}, transparent)`,
            marginTop: 18,
          }}
        />
        <div
          style={{
            opacity: tagOpacity,
            fontFamily: montserrat,
            fontWeight: 300,
            fontSize: 30,
            letterSpacing: "0.55em",
            color: GOLD,
            textTransform: "uppercase",
            marginLeft: "0.55em",
          }}
        >
          Joyas · Desde 1979
        </div>
      </div>
    </AbsoluteFill>
  );
};
