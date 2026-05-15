import React from "react";
import { AbsoluteFill } from "remotion";

export const WoodTexture: React.FC<{ opacity?: number }> = ({ opacity = 0.15 }) => {
  return (
    <AbsoluteFill
      style={{
        opacity,
        backgroundImage: `
          repeating-linear-gradient(
            90deg,
            rgba(80, 50, 30, 0.4) 0px,
            rgba(60, 35, 20, 0.4) 2px,
            rgba(90, 55, 30, 0.4) 4px,
            rgba(70, 40, 25, 0.4) 6px,
            rgba(100, 60, 35, 0.4) 9px,
            rgba(75, 45, 25, 0.4) 12px
          ),
          radial-gradient(ellipse at 30% 40%, rgba(140, 85, 45, 0.3), transparent 60%),
          radial-gradient(ellipse at 70% 70%, rgba(110, 65, 35, 0.3), transparent 50%)
        `,
        backgroundColor: "#1a0f08",
        mixBlendMode: "screen",
      }}
    />
  );
};

export const NoiseOverlay: React.FC<{ opacity?: number }> = ({ opacity = 0.08 }) => {
  return (
    <AbsoluteFill
      style={{
        opacity,
        backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3'/><feColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")`,
        mixBlendMode: "overlay",
        pointerEvents: "none",
      }}
    />
  );
};
