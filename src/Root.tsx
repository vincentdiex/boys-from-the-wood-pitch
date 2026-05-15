import React from "react";
import { Composition } from "remotion";
import { MainVideo } from "./Composition";

const FPS = 30;
const DURATION_SECONDS = 15;

export const Root: React.FC = () => {
  return (
    <Composition
      id="BoysFromTheWood"
      component={MainVideo}
      durationInFrames={FPS * DURATION_SECONDS}
      fps={FPS}
      width={1080}
      height={1920}
    />
  );
};
