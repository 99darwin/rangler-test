import React from "react";
import { AbsoluteFill } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { Intro } from "./scenes/Intro";
import { Demo } from "./scenes/Demo";
import { Features } from "./scenes/Features";
import { Outro } from "./scenes/Outro";
import {
  INTRO_DURATION,
  DEMO_DURATION,
  FEATURES_DURATION,
  OUTRO_DURATION,
  TRANSITION_DURATION,
} from "./constants";

export const RanglerVideo: React.FC = () => {
  const transitionTiming = linearTiming({
    durationInFrames: TRANSITION_DURATION,
  });

  return (
    <AbsoluteFill>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={INTRO_DURATION}>
          <Intro />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence durationInFrames={DEMO_DURATION}>
          <Demo />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence durationInFrames={FEATURES_DURATION}>
          <Features />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence durationInFrames={OUTRO_DURATION}>
          <Outro />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
