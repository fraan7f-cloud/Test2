import { Composition } from "remotion";
import { EndCard } from "./scenes/EndCard";
import { BolsaFoto } from "./scenes/BolsaFoto";

/**
 * The store footage is cut directly with ffmpeg (see build.sh) so it keeps its
 * original quality and 60 fps. Remotion renders the bag scene and the closing card.
 */
export const MyComposition = () => {
  return (
    <>
      <Composition
        id="Bolsa"
        component={BolsaFoto}
        durationInFrames={222}
        fps={60}
        width={1080}
        height={1920}
      />
      <Composition
        id="Cierre"
        component={EndCard}
        durationInFrames={150}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
