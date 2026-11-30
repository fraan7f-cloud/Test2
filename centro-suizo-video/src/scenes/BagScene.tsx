import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  random,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  GOLD,
  GOLD_LIGHT,
  IVORY,
  cinzel,
  cormorant,
  goldText,
  montserrat,
} from "../brand";

const FLOOR_Y = 1330;

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Faceted brilliant-cut stone seen from the side, sitting on prongs. */
const Gem: React.FC<{ cx: number; cy: number; w: number }> = ({ cx, cy, w }) => {
  const h1 = w * 0.32; // crown
  const h2 = w * 0.62; // pavilion
  const t = w * 0.3; // table half-width
  const g = w / 2;
  return (
    <g transform={`translate(${cx} ${cy})`}>
      {/* prongs */}
      <path
        d={`M${-g * 0.7} ${h1 + h2 * 0.2} L${-g * 0.35} ${h1 + h2 + w * 0.12} M${g * 0.7} ${h1 + h2 * 0.2} L${g * 0.35} ${h1 + h2 + w * 0.12}`}
        stroke="url(#goldBand)"
        strokeWidth={w * 0.07}
        strokeLinecap="round"
      />
      {/* crown */}
      <path d={`M${-t} 0 L${t} 0 L${g} ${h1} L${-g} ${h1} Z`} fill="url(#gemCrown)" />
      <path d={`M${-t} 0 L0 ${h1} L${t} 0`} fill="rgba(255,255,255,0.35)" />
      <path d={`M${-g} ${h1} L${-t} 0 L${-t * 0.2} ${h1} Z`} fill="rgba(170,190,215,0.35)" />
      <path d={`M${g} ${h1} L${t} 0 L${t * 0.3} ${h1} Z`} fill="rgba(255,255,255,0.55)" />
      {/* pavilion */}
      <path d={`M${-g} ${h1} L${g} ${h1} L0 ${h1 + h2} Z`} fill="url(#gemPav)" />
      <path d={`M${-g * 0.35} ${h1} L0 ${h1 + h2} L${g * 0.2} ${h1} Z`} fill="rgba(255,255,255,0.5)" />
      <path d={`M${g * 0.55} ${h1} L0 ${h1 + h2} L${g} ${h1} Z`} fill="rgba(120,140,170,0.35)" />
      <path
        d={`M${-t} 0 L${t} 0 L${g} ${h1} L0 ${h1 + h2} L${-g} ${h1} Z`}
        fill="none"
        stroke="rgba(255,255,255,0.7)"
        strokeWidth={1.2}
      />
      {/* prong tips */}
      <circle cx={-g * 0.92} cy={h1 * 0.95} r={w * 0.055} fill={GOLD_LIGHT} />
      <circle cx={g * 0.92} cy={h1 * 0.95} r={w * 0.055} fill={GOLD_LIGHT} />
    </g>
  );
};

/** Upright solitaire engagement ring. (x,y) = bottom of the band. */
const Ring: React.FC<{ x: number; y: number; r: number; rotate?: number }> = ({
  x,
  y,
  r,
  rotate = 0,
}) => {
  const rx = r * 0.86;
  const ry = r;
  const cy = -ry;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      {/* back half of band (darker) */}
      <ellipse cx={0} cy={cy} rx={rx} ry={ry} fill="none" stroke="#6b4f1f" strokeWidth={r * 0.17} />
      {/* front band */}
      <ellipse
        cx={0}
        cy={cy}
        rx={rx * 0.97}
        ry={ry * 0.99}
        fill="none"
        stroke="url(#goldBand)"
        strokeWidth={r * 0.13}
      />
      <ellipse
        cx={-r * 0.05}
        cy={cy}
        rx={rx * 0.9}
        ry={ry * 0.92}
        fill="none"
        stroke="rgba(255,244,210,0.55)"
        strokeWidth={r * 0.025}
        strokeDasharray={`${r * 1.4} ${r * 4}`}
        strokeDashoffset={-r * 0.6}
      />
      <Gem cx={0} cy={-ry * 2 - r * 0.62} w={r * 0.7} />
    </g>
  );
};

/** Four-point twinkle. */
const Sparkle: React.FC<{ x: number; y: number; size: number; o: number }> = ({
  x,
  y,
  size,
  o,
}) => (
  <g transform={`translate(${x} ${y}) scale(${size})`} opacity={o}>
    <path
      d="M0 -1 L0.12 -0.12 L1 0 L0.12 0.12 L0 1 L-0.12 0.12 L-1 0 L-0.12 -0.12 Z"
      fill="#fffaf0"
    />
    <circle r={0.22} fill="#fff" />
  </g>
);

/** Matte black shopping bag with gold-foil logo. */
const Bag: React.FC<{ sweep: number }> = ({ sweep }) => {
  // front face
  const L = 200;
  const R = 640;
  const T = 760;
  const B = FLOOR_Y;
  const depth = 120; // side gusset width
  return (
    <g>
      {/* tissue paper peeking out */}
      <path
        d={`M${L + 40} ${T + 10} L${L + 110} ${T - 120} L${L + 170} ${T - 30} L${L + 250} ${T - 165} L${L + 320} ${T - 40} L${L + 400} ${T - 110} L${R - 10} ${T + 10} Z`}
        fill="url(#tissue)"
      />
      <path
        d={`M${L + 250} ${T - 165} L${L + 230} ${T + 5} M${L + 110} ${T - 120} L${L + 135} ${T + 5}`}
        stroke="rgba(150,120,80,0.35)"
        strokeWidth={2}
      />
      {/* back handle */}
      <path
        d={`M${L + 150} ${T + 20} C ${L + 160} ${T - 230}, ${R - 70} ${T - 230}, ${R - 60} ${T + 20}`}
        fill="none"
        stroke="#3d2f1a"
        strokeWidth={11}
        strokeLinecap="round"
      />
      {/* side gusset */}
      <path
        d={`M${R} ${T} L${R + depth} ${T - 40} L${R + depth} ${B - 30} L${R} ${B} Z`}
        fill="url(#bagSide)"
      />
      <path
        d={`M${R} ${T} L${R + depth * 0.5} ${T + 60} L${R + depth} ${T - 40}`}
        fill="none"
        stroke="rgba(255,255,255,0.06)"
        strokeWidth={2}
      />
      {/* front face */}
      <rect x={L} y={T} width={R - L} height={B - T} fill="url(#bagFront)" />
      {/* top fold band */}
      <rect x={L} y={T} width={R - L} height={46} fill="rgba(255,255,255,0.035)" />
      <line x1={L} y1={T + 46} x2={R} y2={T + 46} stroke="rgba(0,0,0,0.5)" strokeWidth={2} />
      {/* rim highlight */}
      <line x1={L} y1={T} x2={R} y2={T} stroke="rgba(255,236,190,0.35)" strokeWidth={2} />
      {/* handle holes + front rope handle */}
      <circle cx={L + 150} cy={T + 24} r={7} fill="#000" stroke={GOLD} strokeWidth={2} />
      <circle cx={R - 150} cy={T + 24} r={7} fill="#000" stroke={GOLD} strokeWidth={2} />
      <path
        d={`M${L + 150} ${T + 24} C ${L + 150} ${T - 250}, ${R - 150} ${T - 250}, ${R - 150} ${T + 24}`}
        fill="none"
        stroke="url(#goldBand)"
        strokeWidth={10}
        strokeLinecap="round"
      />
      {/* gold foil logo */}
      <g transform={`translate(${(L + R) / 2} ${T + 250})`}>
        <g transform="translate(0 -110) scale(1.35)" fill="none" stroke="url(#foil)" strokeWidth={2.2} strokeLinejoin="round" strokeLinecap="round">
          <path d="M-35 0 L35 0 L50 18 L0 62 L-50 18 Z" />
          <path d="M-50 18 L50 18" />
          <path d="M-35 0 L-24 18 L-12 0 L0 18 L12 0 L24 18 L35 0" />
          <path d="M-24 18 L0 62 L24 18 M0 18 L0 62" />
        </g>
        <text
          x={0}
          y={30}
          textAnchor="middle"
          fontFamily={cinzel}
          fontSize={64}
          fill="url(#foil)"
          letterSpacing={2}
        >
          <tspan fontSize={84}>C</tspan>ENTR<tspan fontSize={84}>O</tspan>
        </text>
        <text
          x={0}
          y={92}
          textAnchor="middle"
          fontFamily={cinzel}
          fontSize={64}
          fill="url(#foil)"
          letterSpacing={2}
        >
          SUIZ<tspan fontSize={84}>O</tspan>
        </text>
        <text
          x={0}
          y={150}
          textAnchor="middle"
          fontFamily={montserrat}
          fontSize={17}
          letterSpacing={9}
          fill={GOLD}
          opacity={0.85}
        >
          JOYAS · DESDE 1979
        </text>
      </g>
      {/* moving light sweep across the bag */}
      <g clipPath="url(#bagClip)">
        <rect
          x={L + sweep}
          y={T}
          width={R - L}
          height={B - T}
          fill="url(#sweep)"
          style={{ mixBlendMode: "screen" }}
        />
      </g>
    </g>
  );
};

/** Open presentation box with a ring inside. */
const RingBox: React.FC<{ lid: number; ringLift: number }> = ({ lid, ringLift }) => {
  const x = 700;
  const w = 290;
  const baseH = 150;
  const B = FLOOR_Y;
  const T = B - baseH;
  const lidH = 210 * lid;
  return (
    <g>
      {/* lid (opened, hinged at back top) */}
      <g>
        <rect x={x} y={T - 18 - lidH} width={w} height={lidH} rx={14} fill="#15100d" />
        <rect
          x={x + 16}
          y={T - 18 - lidH + 14}
          width={w - 32}
          height={Math.max(0, lidH - 22)}
          rx={8}
          fill="url(#satin)"
        />
        <text
          x={x + w / 2}
          y={T - 18 - lidH + 44}
          textAnchor="middle"
          fontFamily={cinzel}
          fontSize={20}
          fill={GOLD}
          opacity={0.9 * lid}
          letterSpacing={3}
        >
          CENTRO SUIZO
        </text>
      </g>
      {/* top opening of base */}
      <rect x={x} y={T - 22} width={w} height={44} rx={12} fill="#0d0a08" />
      <rect x={x + 14} y={T - 14} width={w - 28} height={30} rx={8} fill="url(#satin)" />
      {/* ring in cushion slot */}
      <g transform={`translate(0 ${-ringLift})`}>
        <Ring x={x + w / 2} y={T + 8} r={58} />
      </g>
      {/* cushion front lip covering bottom of ring */}
      <rect x={x + 14} y={T + 2} width={w - 28} height={18} rx={6} fill="#e8dcc6" />
      <line x1={x + w / 2} y1={T + 2} x2={x + w / 2} y2={T + 20} stroke="rgba(120,90,60,0.4)" strokeWidth={2} />
      {/* base front */}
      <rect x={x} y={T + 18} width={w} height={baseH - 18} rx={10} fill="url(#velvet)" />
      <line x1={x + 8} y1={T + 20} x2={x + w - 8} y2={T + 20} stroke={GOLD} strokeWidth={1.5} opacity={0.6} />
    </g>
  );
};

export const BagScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames, width, height } = useVideoConfig();

  const push = interpolate(frame, [0, durationInFrames], [1.0, 1.07], {
    easing: Easing.inOut(Easing.quad),
  });
  const bagIn = interpolate(frame, [0, 34], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const boxIn = interpolate(frame, [14, 44], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const lid = interpolate(frame, [40, 72], [0.12, 1], { ...clamp, easing: Easing.out(Easing.back(1.2)) });
  const ringLift = interpolate(frame, [62, 92], [0, 14], { ...clamp, easing: Easing.out(Easing.cubic) });
  const ring2In = interpolate(frame, [52, 82], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const sweep = interpolate(frame, [70, 130], [-520, 560], clamp);
  const t1 = interpolate(frame, [22, 50], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const t2 = interpolate(frame, [60, 90], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const t3 = interpolate(frame, [110, 140], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const spot = interpolate(frame, [0, 40], [0.4, 1], clamp);

  const twinkle = (seed: number, startAt: number) => {
    const period = 46;
    const ph = ((frame + seed * 13) % period) / period;
    const on = frame > startAt ? 1 : 0;
    return on * Math.max(0, Math.sin(ph * Math.PI)) ** 6;
  };

  const bokeh = new Array(22).fill(0).map((_, i) => {
    const bx = random(`bx${i}`) * width;
    const by = random(`by${i}`) * 1100 + 80;
    const r = 8 + random(`br${i}`) * 34;
    const drift = Math.sin((frame + i * 20) / 60) * 14;
    const o = 0.05 + random(`bo${i}`) * 0.16;
    return { bx: bx + drift, by: by - frame * (0.15 + random(`bs${i}`) * 0.25), r, o };
  });

  const objects = (
    <>
      <g opacity={bagIn} transform={`translate(0 ${(1 - bagIn) * 40})`}>
        <Bag sweep={sweep} />
      </g>
      <g opacity={boxIn} transform={`translate(${(1 - boxIn) * 40} 0)`}>
        <RingBox lid={lid} ringLift={ringLift} />
      </g>
      {/* second solitaire leaning beside the box */}
      <g opacity={ring2In} transform={`translate(0 ${(1 - ring2In) * 30})`}>
        <Ring x={612} y={FLOOR_Y + 2} r={50} rotate={-10} />
      </g>
    </>
  );

  return (
    <AbsoluteFill style={{ backgroundColor: "#070605", overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `scale(${push})`, transformOrigin: "50% 62%" }}>
        {/* spotlight backdrop */}
        <AbsoluteFill
          style={{
            opacity: spot,
            background:
              "radial-gradient(ellipse 70% 45% at 50% 52%, #3b2d1d 0%, #1b1510 45%, #080706 80%)",
          }}
        />
        <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ position: "absolute", inset: 0 }}>
          <defs>
            <linearGradient id="goldBand" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#fff1c4" />
              <stop offset="0.35" stopColor="#d9b46a" />
              <stop offset="0.65" stopColor="#8a6a2e" />
              <stop offset="1" stopColor="#f0d48e" />
            </linearGradient>
            <linearGradient id="foil" x1="0" y1="0" x2="1" y2="0.3">
              <stop offset="0" stopColor="#8a6a2e" />
              <stop offset="0.4" stopColor="#e7c983" />
              <stop offset="0.55" stopColor="#fff0c2" />
              <stop offset="0.75" stopColor="#c9a159" />
              <stop offset="1" stopColor="#8a6a2e" />
            </linearGradient>
            <linearGradient id="gemCrown" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="0.5" stopColor="#dfe8f2" />
              <stop offset="1" stopColor="#9fb0c4" />
            </linearGradient>
            <linearGradient id="gemPav" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#c9d6e6" />
              <stop offset="0.5" stopColor="#ffffff" />
              <stop offset="1" stopColor="#7d8ea6" />
            </linearGradient>
            <linearGradient id="bagFront" x1="0" y1="0" x2="1" y2="0.2">
              <stop offset="0" stopColor="#1c1916" />
              <stop offset="0.45" stopColor="#141210" />
              <stop offset="1" stopColor="#0a0908" />
            </linearGradient>
            <linearGradient id="bagSide" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#070606" />
              <stop offset="1" stopColor="#100e0c" />
            </linearGradient>
            <linearGradient id="tissue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#f7efe0" />
              <stop offset="1" stopColor="#cdb994" />
            </linearGradient>
            <linearGradient id="satin" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#f6eedf" />
              <stop offset="0.5" stopColor="#e3d4b8" />
              <stop offset="1" stopColor="#bba582" />
            </linearGradient>
            <linearGradient id="velvet" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#231a15" />
              <stop offset="1" stopColor="#0c0908" />
            </linearGradient>
            <linearGradient id="sweep" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="rgba(255,230,170,0)" />
              <stop offset="0.5" stopColor="rgba(255,230,170,0.16)" />
              <stop offset="1" stopColor="rgba(255,230,170,0)" />
            </linearGradient>
            <clipPath id="bagClip">
              <rect x={200} y={760} width={440} height={FLOOR_Y - 760} />
            </clipPath>
            <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#1d1711" />
              <stop offset="1" stopColor="#050404" />
            </linearGradient>
            <linearGradient id="reflFade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#fff" stopOpacity="0.32" />
              <stop offset="0.35" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
            <mask id="reflMask">
              <rect x={0} y={FLOOR_Y} width={width} height={height - FLOOR_Y} fill="url(#reflFade)" />
            </mask>
            <filter id="soft">
              <feGaussianBlur stdDeviation="2.5" />
            </filter>
            <filter id="bokehBlur">
              <feGaussianBlur stdDeviation="6" />
            </filter>
          </defs>

          {/* bokeh */}
          <g filter="url(#bokehBlur)">
            {bokeh.map((b, i) => (
              <circle key={i} cx={b.bx} cy={b.by} r={b.r} fill={GOLD} opacity={b.o} />
            ))}
          </g>

          {/* glossy floor */}
          <rect x={0} y={FLOOR_Y} width={width} height={height - FLOOR_Y} fill="url(#floor)" />
          <line x1={0} y1={FLOOR_Y} x2={width} y2={FLOOR_Y} stroke="rgba(217,180,106,0.25)" strokeWidth={1.5} />

          {/* reflection */}
          <g mask="url(#reflMask)">
            <g transform={`translate(0 ${FLOOR_Y * 2}) scale(1 -1)`} filter="url(#soft)">
              {objects}
            </g>
          </g>

          {/* contact shadows */}
          <ellipse cx={440} cy={FLOOR_Y + 4} rx={280} ry={16} fill="rgba(0,0,0,0.7)" filter="url(#soft)" />
          <ellipse cx={845} cy={FLOOR_Y + 4} rx={170} ry={12} fill="rgba(0,0,0,0.7)" filter="url(#soft)" />

          {objects}

          {/* diamond twinkles */}
          <Sparkle x={852} y={1188 - ringLift - 150} size={34} o={twinkle(1, 80)} />
          <Sparkle x={593} y={1206} size={26} o={twinkle(3, 90)} />
          <Sparkle x={500} y={890} size={14} o={twinkle(7, 100) * 0.7} />
          <Sparkle x={360} y={1060} size={10} o={twinkle(5, 110) * 0.6} />
        </svg>
      </AbsoluteFill>

      {/* copy */}
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 190 }}>
        <div
          style={{
            opacity: t1,
            transform: `translateY(${(1 - t1) * 16}px)`,
            fontFamily: montserrat,
            fontWeight: 400,
            fontSize: 26,
            letterSpacing: "0.5em",
            marginLeft: "0.5em",
            color: GOLD,
            textTransform: "uppercase",
          }}
        >
          Nueva colección
        </div>
        <div
          style={{
            opacity: t1,
            transform: `translateY(${(1 - t1) * 24}px)`,
            fontFamily: cinzel,
            fontWeight: 500,
            fontSize: 82,
            lineHeight: 1.08,
            textAlign: "center",
            marginTop: 26,
            letterSpacing: "0.03em",
            ...goldText,
          }}
        >
          Anillos de
          <br />
          compromiso
        </div>
        <div
          style={{
            opacity: t2,
            transform: `translateY(${(1 - t2) * 16}px)`,
            fontFamily: cormorant,
            fontStyle: "italic",
            fontSize: 54,
            color: IVORY,
            marginTop: 24,
            textAlign: "center",
          }}
        >
          para el «sí» más esperado
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 200 }}>
        <div
          style={{
            opacity: t3,
            transform: `translateY(${(1 - t3) * 16}px)`,
            fontFamily: cormorant,
            fontStyle: "italic",
            fontSize: 50,
            color: GOLD_LIGHT,
            textAlign: "center",
            lineHeight: 1.2,
          }}
        >
          El regalo perfecto
          <br />
          ya tiene nombre
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
