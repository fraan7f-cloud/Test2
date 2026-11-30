import React from "react";
import { Video } from "@remotion/media";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { GOLD, IVORY, cormorant, montserrat } from "../brand";

/**
 * One store shot: slowed footage with a gentle push-in and warm grade.
 * The push-in (min scale 1.18, origin 50% 10%) keeps the footage's baked-in
 * corner logo outside the frame.
 */
export const StoreShot: React.FC<{
  sourceStartSec: number;
  playbackRate: number;
  kicker?: string;
  title?: string;
  pan?: number; // horizontal drift in px
}> = ({ sourceStartSec, playbackRate, kicker, title, pan = 0 }) => {
  const frame = useCurrentFrame();
  const { durationInFrames, fps } = useVideoConfig();
  const p = frame / durationInFrames;
  const scale = interpolate(p, [0, 1], [1.18, 1.26]);
  const x = interpolate(p, [0, 1], [-pan / 2, pan / 2]);

  const textIn = interpolate(frame, [6, 24], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const textOut = interpolate(
    frame,
    [durationInFrames - 16, durationInFrames - 4],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const textOpacity = textIn * textOut;

  return (
    <AbsoluteFill style={{ backgroundColor: "#000", overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          transform: `translateX(${x}px) scale(${scale})`,
          transformOrigin: "50% 10%",
          filter: "contrast(1.06) saturate(0.92) sepia(0.12) brightness(0.96)",
        }}
      >
        <Video
          name="Footage"
          src={staticFile("tienda.mp4")}
          trimBefore={Math.round(sourceStartSec * fps)}
          playbackRate={playbackRate}
          muted
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </AbsoluteFill>
      {/* vignette + bottom fade for text legibility */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 42%, transparent 45%, rgba(0,0,0,0.55) 100%)",
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, transparent 55%, rgba(8,6,4,0.78) 100%)",
        }}
      />
      {title ? (
        <AbsoluteFill
          style={{
            justifyContent: "flex-end",
            alignItems: "center",
            paddingBottom: 250,
            opacity: textOpacity,
          }}
        >
          {kicker ? (
            <div
              style={{
                fontFamily: montserrat,
                fontWeight: 400,
                fontSize: 26,
                letterSpacing: "0.5em",
                marginLeft: "0.5em",
                color: GOLD,
                textTransform: "uppercase",
                marginBottom: 22,
                transform: `translateY(${(1 - textIn) * 14}px)`,
              }}
            >
              {kicker}
            </div>
          ) : null}
          <div
            style={{
              fontFamily: cormorant,
              fontStyle: "italic",
              fontWeight: 400,
              fontSize: 84,
              lineHeight: 1.05,
              color: IVORY,
              textAlign: "center",
              maxWidth: 900,
              textShadow: "0 4px 30px rgba(0,0,0,0.6)",
              transform: `translateY(${(1 - textIn) * 24}px)`,
              filter: `blur(${(1 - textIn) * 6}px)`,
            }}
          >
            {title}
          </div>
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};
