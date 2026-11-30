import React from "react";
import { Audio } from "@remotion/media";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import {
  AbsoluteFill,
  Composition,
  interpolate,
  staticFile,
  useVideoConfig,
} from "remotion";
import { Intro } from "./scenes/Intro";
import { StoreShot } from "./scenes/StoreShot";
import { BagScene } from "./scenes/BagScene";
import { EndCard } from "./scenes/EndCard";

const FPS = 30;
const T = 14; // crossfade length
const SLOW = 0.6; // footage slow-motion (source is 60fps)

// scene durations
const INTRO = 78;
const SHOTS = [60, 48, 48, 45, 48, 48, 45];
const BAG = 255;
const END = 195;
const TOTAL =
  INTRO + SHOTS.reduce((a, b) => a + b, 0) + BAG + END - T * (SHOTS.length + 2);

const xfade = () => (
  <TransitionSeries.Transition
    presentation={fade()}
    timing={linearTiming({ durationInFrames: T })}
  />
);

export const CentroSuizo: React.FC = () => {
  const { durationInFrames } = useVideoConfig();
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <TransitionSeries name="Escenas">
        <TransitionSeries.Sequence name="Intro logo" durationInFrames={INTRO}>
          <Intro />
        </TransitionSeries.Sequence>
        {xfade()}
        <TransitionSeries.Sequence name="Letrero" durationInFrames={SHOTS[0]}>
          <StoreShot sourceStartSec={0.75} playbackRate={SLOW} title="Joyas con historia" pan={30} />
        </TransitionSeries.Sequence>
        {xfade()}
        <TransitionSeries.Sequence name="Aros de perla" durationInFrames={SHOTS[1]}>
          <StoreShot sourceStartSec={2.0} playbackRate={SLOW} pan={-40} />
        </TransitionSeries.Sequence>
        {xfade()}
        <TransitionSeries.Sequence name="Argollas" durationInFrames={SHOTS[2]}>
          <StoreShot sourceStartSec={3.0} playbackRate={SLOW} title="Oro que enamora" pan={40} />
        </TransitionSeries.Sequence>
        {xfade()}
        <TransitionSeries.Sequence name="Collares" durationInFrames={SHOTS[3]}>
          <StoreShot sourceStartSec={4.0} playbackRate={SLOW} pan={-30} />
        </TransitionSeries.Sequence>
        {xfade()}
        <TransitionSeries.Sequence name="Pulseras" durationInFrames={SHOTS[4]}>
          <StoreShot sourceStartSec={7.0} playbackRate={SLOW} title="Detalles que se recuerdan" pan={30} />
        </TransitionSeries.Sequence>
        {xfade()}
        <TransitionSeries.Sequence name="Aros" durationInFrames={SHOTS[5]}>
          <StoreShot sourceStartSec={8.0} playbackRate={SLOW} pan={-40} />
        </TransitionSeries.Sequence>
        {xfade()}
        <TransitionSeries.Sequence name="Anillos" durationInFrames={SHOTS[6]}>
          <StoreShot sourceStartSec={8.85} playbackRate={SLOW} title="Piezas únicas para ti" pan={30} />
        </TransitionSeries.Sequence>
        {xfade()}
        <TransitionSeries.Sequence name="Bolsa y anillos" durationInFrames={BAG}>
          <BagScene />
        </TransitionSeries.Sequence>
        {xfade()}
        <TransitionSeries.Sequence name="Cierre" durationInFrames={END}>
          <EndCard />
        </TransitionSeries.Sequence>
      </TransitionSeries>
      <Audio
        name="Música"
        src={staticFile("musica.mp3")}
        volume={(f) =>
          interpolate(
            f,
            [0, 15, durationInFrames - 45, durationInFrames - 2],
            [0, 0.9, 0.9, 0],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
          )
        }
      />
    </AbsoluteFill>
  );
};

export const MyComposition = () => {
  return (
    <Composition
      id="CentroSuizo"
      component={CentroSuizo}
      durationInFrames={TOTAL}
      fps={FPS}
      width={1080}
      height={1920}
    />
  );
};
