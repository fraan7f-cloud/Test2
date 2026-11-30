import React from "react";
import { loadFont as loadCinzel } from "@remotion/google-fonts/Cinzel";
import { loadFont as loadCormorant } from "@remotion/google-fonts/CormorantGaramond";
import { loadFont as loadMontserrat } from "@remotion/google-fonts/Montserrat";

export const cinzel = loadCinzel("normal", {
  weights: ["400", "500", "600"],
  subsets: ["latin"],
}).fontFamily;
export const cormorant = loadCormorant("normal", {
  weights: ["300", "400", "500"],
  subsets: ["latin"],
}).fontFamily;
loadCormorant("italic", { weights: ["300", "400"], subsets: ["latin"] });
export const montserrat = loadMontserrat("normal", {
  weights: ["300", "400", "500"],
  subsets: ["latin"],
}).fontFamily;

export const GOLD = "#d9b46a";
export const GOLD_LIGHT = "#f3dfa8";
export const GOLD_DARK = "#8a6a2e";
export const IVORY = "#f6efe3";
export const INK = "#0b0a09";

export const PHONE = "+56 9 6350 2098";
export const ADDRESS_1 = "Arturo Prat 478";
export const ADDRESS_2 = "18 de Septiembre · Local 3";

/** Diamond mark from the Centro Suizo logo, drawn as a line icon. */
export const DiamondMark: React.FC<{
  size: number;
  color: string;
  strokeWidth?: number;
  draw?: number; // 0..1 line-draw progress
}> = ({ size, color, strokeWidth = 3, draw = 1 }) => {
  const dash = 600;
  const common = {
    fill: "none",
    stroke: color,
    strokeWidth,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    strokeDasharray: dash,
    strokeDashoffset: dash * (1 - draw),
  };
  return (
    <svg width={size} height={size * 0.66} viewBox="-54 -4 108 71">
      <path d="M-35 0 L35 0 L50 18 L0 62 L-50 18 Z" {...common} />
      <path d="M-50 18 L50 18" {...common} />
      <path
        d="M-35 0 L-24 18 L-12 0 L0 18 L12 0 L24 18 L35 0"
        {...common}
      />
      <path d="M-24 18 L0 62 L24 18" {...common} />
      <path d="M0 18 L0 62" {...common} />
    </svg>
  );
};

/** Wordmark in the style of the Centro Suizo logo (larger C/O and S/O). */
export const Wordmark: React.FC<{
  size: number; // cap height base in px
  color: string;
  letterSpacing?: number;
}> = ({ size, color, letterSpacing = 0.04 }) => {
  const big = { fontSize: size * 1.32 };
  return (
    <div
      style={{
        fontFamily: cinzel,
        color,
        textAlign: "center",
        lineHeight: 0.86,
        letterSpacing: `${letterSpacing}em`,
        fontWeight: 400,
      }}
    >
      <div style={{ fontSize: size }}>
        <span style={big}>C</span>ENTR<span style={big}>O</span>
      </div>
      <div style={{ fontSize: size }}>
        SUIZ<span style={big}>O</span>
      </div>
    </div>
  );
};

export const Logo: React.FC<{
  scale?: number;
  color?: string;
  draw?: number;
}> = ({ scale = 1, color = IVORY, draw = 1 }) => (
  <div
    style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 14 * scale,
    }}
  >
    <DiamondMark size={150 * scale} color={color} strokeWidth={2.6} draw={draw} />
    <Wordmark size={64 * scale} color={color} />
  </div>
);

/** Gold gradient text style. */
export const goldText: React.CSSProperties = {
  backgroundImage: `linear-gradient(100deg, ${GOLD_DARK} 0%, ${GOLD} 30%, ${GOLD_LIGHT} 50%, ${GOLD} 70%, ${GOLD_DARK} 100%)`,
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  color: "transparent",
};
