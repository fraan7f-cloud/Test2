import { Composition } from "remotion";
import { EndCard } from "./scenes/EndCard";

/**
 * Only the closing card is rendered in Remotion. The store footage is cut
 * directly with ffmpeg (see build.sh) so it keeps its original quality and 60 fps.
 */
export const MyComposition = () => {
  return (
    <Composition
      id="Cierre"
      component={EndCard}
      durationInFrames={150}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
