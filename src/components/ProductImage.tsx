import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";

type Props = {
  src: string;
  opacity?: number;
  scale?: number;
  offsetX?: number;
  offsetY?: number;
  blur?: number;
  fit?: "cover" | "contain";
};

export const ProductImage: React.FC<Props> = ({
  src,
  opacity = 1,
  scale = 1,
  offsetX = 0,
  offsetY = 0,
  blur = 0,
  fit = "cover",
}) => {
  return (
    <AbsoluteFill
      style={{
        opacity,
        transform: `translate(${offsetX}px, ${offsetY}px) scale(${scale})`,
        filter: blur > 0 ? `blur(${blur}px)` : undefined,
        overflow: "hidden",
      }}
    >
      <Img
        src={staticFile(src)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: fit,
        }}
      />
    </AbsoluteFill>
  );
};
