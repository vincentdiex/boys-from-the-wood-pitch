import React from "react";
import { AbsoluteFill, Series } from "remotion";
import { loadFont as loadBebas } from "@remotion/google-fonts/BebasNeue";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadSpaceGrotesk } from "@remotion/google-fonts/SpaceGrotesk";
import { TraditionScene } from "./scenes/TraditionScene";

loadBebas();
loadInter();
loadSpaceGrotesk();

import { DropScene } from "./scenes/DropScene";
import { ShowcaseScene } from "./scenes/ShowcaseScene";
import { HeroScene } from "./scenes/HeroScene";
import { ProductsScene } from "./scenes/ProductsScene";
import { OutroScene } from "./scenes/OutroScene";

export const MainVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0A0A0A" }}>
      <Series>
        <Series.Sequence durationInFrames={60}>
          <TraditionScene />
        </Series.Sequence>
        <Series.Sequence durationInFrames={30}>
          <DropScene />
        </Series.Sequence>
        <Series.Sequence durationInFrames={120}>
          <ShowcaseScene />
        </Series.Sequence>
        <Series.Sequence durationInFrames={120}>
          <HeroScene />
        </Series.Sequence>
        <Series.Sequence durationInFrames={90}>
          <ProductsScene />
        </Series.Sequence>
        <Series.Sequence durationInFrames={30}>
          <OutroScene />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
