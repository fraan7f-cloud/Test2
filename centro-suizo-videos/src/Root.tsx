import { Composition } from "remotion";
import data from "./data.json";
import { CentroSuizoVideo, FPS, totalSeconds, VideoData } from "./CentroSuizoVideo";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {(data as VideoData[]).map((v) => (
        <Composition
          key={v.id}
          id={`CS-${v.id}`}
          component={CentroSuizoVideo}
          durationInFrames={Math.ceil(totalSeconds(v) * FPS)}
          fps={FPS}
          width={1080}
          height={1920}
          defaultProps={{ v }}
        />
      ))}
    </>
  );
};
