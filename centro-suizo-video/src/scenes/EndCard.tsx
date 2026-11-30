import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
} from "remotion";
import {
  ADDRESS_1,
  ADDRESS_2,
  GOLD,
  GOLD_LIGHT,
  INK,
  IVORY,
  Logo,
  PHONE,
  cormorant,
  goldText,
  montserrat,
} from "../brand";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Slowly moving black-satin backdrop made of soft warm highlights. */
const Satin: React.FC = () => {
  const frame = useCurrentFrame();
  const folds = [
    { x: 20, y: 18, w: 900, h: 260, a: -24, s: 0.9 },
    { x: 70, y: 40, w: 1100, h: 200, a: -32, s: 1.2 },
    { x: 30, y: 66, w: 1000, h: 240, a: -18, s: 0.7 },
    { x: 80, y: 88, w: 900, h: 180, a: -28, s: 1.0 },
  ];
  return (
    <AbsoluteFill style={{ backgroundColor: INK, overflow: "hidden" }}>
      {folds.map((f, i) => {
        const dx = Math.sin((frame / 70) * f.s + i) * 60;
        const dy = Math.cos((frame / 90) * f.s + i * 2) * 40;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `${f.x}%`,
              top: `${f.y}%`,
              width: f.w,
              height: f.h,
              marginLeft: -f.w / 2,
              marginTop: -f.h / 2,
              transform: `translate(${dx}px, ${dy}px) rotate(${f.a}deg)`,
              background:
                "radial-gradient(ellipse at center, rgba(170,130,70,0.42) 0%, rgba(100,74,36,0.2) 40%, transparent 70%)",
              filter: "blur(30px)",
            }}
          />
        );
      })}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, transparent 30%, rgba(0,0,0,0.7) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};

export const EndCard: React.FC = () => {
  const frame = useCurrentFrame();
  const a = (s: number, e: number) =>
    interpolate(frame, [s, e], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });

  const logo = a(0, 26);
  const head = a(16, 44);
  const sub = a(34, 58);
  const pill = a(50, 72);
  const addr = a(62, 86);
  const pulse = 1 + Math.max(0, Math.sin((frame - 80) / 9)) * 0.03 * (frame > 80 ? 1 : 0);
  const sheen = interpolate(frame, [80, 120], [-40, 140], clamp);

  return (
    <AbsoluteFill name="End card">
      <Satin />
      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "space-between",
          paddingTop: 250,
          paddingBottom: 230,
        }}
      >
        <div style={{ opacity: logo, transform: `scale(${0.94 + logo * 0.06})` }}>
          <Logo scale={0.95} color={GOLD_LIGHT} draw={logo} />
        </div>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div
            style={{
              opacity: head,
              transform: `translateY(${(1 - head) * 24}px)`,
              fontFamily: cormorant,
              fontWeight: 400,
              fontSize: 96,
              lineHeight: 1.04,
              textAlign: "center",
              color: IVORY,
            }}
          >
            Celebra tu amor
            <br />
            <span style={{ fontStyle: "italic", ...goldText }}>con piezas únicas</span>
          </div>
          <div
            style={{
              opacity: sub,
              transform: `translateY(${(1 - sub) * 14}px)`,
              fontFamily: montserrat,
              fontWeight: 300,
              fontSize: 30,
              lineHeight: 1.5,
              color: "rgba(246,239,227,0.82)",
              textAlign: "center",
              marginTop: 36,
              maxWidth: 820,
            }}
          >
            Más de 45 años acompañando los momentos
            <br />
            más importantes de tu vida.
          </div>

          {/* CTA pill */}
          <div
            style={{
              opacity: pill,
              transform: `translateY(${(1 - pill) * 14}px) scale(${pulse})`,
              marginTop: 70,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 18,
            }}
          >
            <div
              style={{
                fontFamily: montserrat,
                fontWeight: 500,
                fontSize: 24,
                letterSpacing: "0.38em",
                marginLeft: "0.38em",
                color: GOLD,
                textTransform: "uppercase",
              }}
            >
              Escríbenos y reserva el tuyo
            </div>
            <div
              style={{
                position: "relative",
                overflow: "hidden",
                padding: "22px 64px",
                borderRadius: 999,
                border: `1.5px solid ${GOLD}`,
                background:
                  "linear-gradient(180deg, rgba(217,180,106,0.16), rgba(217,180,106,0.04))",
                fontFamily: montserrat,
                fontWeight: 400,
                fontSize: 46,
                letterSpacing: "0.06em",
                color: GOLD_LIGHT,
                boxShadow: "0 0 40px rgba(217,180,106,0.18)",
              }}
            >
              {PHONE}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: `linear-gradient(100deg, transparent ${sheen - 20}%, rgba(255,240,200,0.35) ${sheen}%, transparent ${sheen + 20}%)`,
                }}
              />
            </div>
          </div>
        </div>

        <div
          style={{
            opacity: addr,
            fontFamily: montserrat,
            fontWeight: 400,
            fontSize: 24,
            letterSpacing: "0.3em",
            marginLeft: "0.3em",
            lineHeight: 1.7,
            color: "rgba(246,239,227,0.75)",
            textAlign: "center",
            textTransform: "uppercase",
          }}
        >
          {ADDRESS_1}
          <br />
          {ADDRESS_2}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
