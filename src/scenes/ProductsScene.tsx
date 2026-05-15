import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, spring, useVideoConfig } from "remotion";
import { colors, fonts } from "../components/theme";
import { NoiseOverlay } from "../components/WoodTexture";

const PRODUCTS = [
  { label: "RÄUCHERMÄNNCHEN", color: "#FF4D00" },
  { label: "SCHWIBBÖGEN", color: "#D4A574" },
  { label: "HOODIES", color: "#F5F0EB" },
  { label: "PATCHES", color: "#FF4D00" },
  { label: "PINS", color: "#D4A574" },
  { label: "BEANIES", color: "#F5F0EB" },
];

const SLOT_DURATION = 15;

const ProductSlot: React.FC<{
  label: string;
  color: string;
  localFrame: number;
  index: number;
}> = ({ label, color, localFrame, index }) => {
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: localFrame,
    fps,
    config: { damping: 14, stiffness: 280, mass: 0.4 },
  });

  const opacity = interpolate(localFrame, [0, 3, SLOT_DURATION - 3, SLOT_DURATION], [0, 1, 1, 0]);
  const skew = interpolate(localFrame, [0, 6], [-20, 0], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        opacity,
      }}
    >
      <div
        style={{
          transform: `skewX(${skew}deg) scale(${0.85 + enter * 0.2})`,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: fonts.accent,
            fontSize: 28,
            color: colors.wood,
            letterSpacing: 8,
            marginBottom: 30,
            opacity: 0.7,
          }}
        >
          0{index + 1} / 06
        </div>

        <div
          style={{
            fontFamily: fonts.display,
            fontSize: 180,
            fontWeight: 900,
            color,
            letterSpacing: -4,
            lineHeight: 0.9,
            textShadow: `0 0 60px ${color}40`,
          }}
        >
          {label}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const ProductsScene: React.FC = () => {
  const frame = useCurrentFrame();

  const slotIndex = Math.floor(frame / SLOT_DURATION);
  const product = PRODUCTS[slotIndex];

  if (!product) return null;

  const localFrame = frame - slotIndex * SLOT_DURATION;

  // Background flips between dark / accent
  const bgColor = slotIndex % 2 === 0 ? "#0A0A0A" : "#15080a";

  return (
    <AbsoluteFill style={{ backgroundColor: bgColor }}>
      {/* Diagonal stripe accent */}
      <div
        style={{
          position: "absolute",
          top: "20%",
          left: "-10%",
          right: "-10%",
          height: 80,
          background: product.color,
          opacity: 0.15,
          transform: `rotate(-${4 + slotIndex * 2}deg)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "20%",
          left: "-10%",
          right: "-10%",
          height: 40,
          background: product.color,
          opacity: 0.1,
          transform: `rotate(${3 + slotIndex * 2}deg)`,
        }}
      />

      <ProductSlot
        label={product.label}
        color={product.color}
        localFrame={localFrame}
        index={slotIndex}
      />

      <NoiseOverlay opacity={0.06} />
    </AbsoluteFill>
  );
};
