import React from "react";
import { Composition } from "remotion";
import { RanglerVideo } from "./RanglerVideo";
import { FPS, WIDTH, HEIGHT, TOTAL_DURATION } from "./constants";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="RanglerVideo"
      component={RanglerVideo}
      durationInFrames={TOTAL_DURATION}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  );
};
