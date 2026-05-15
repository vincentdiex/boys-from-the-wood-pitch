import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig, random } from "remotion";
import { colors, fonts } from "../components/theme";
import { NoiseOverlay } from "../components/WoodTexture";

export const DropScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // Flash at start (impact)
  const flashOpacity = interpolate(frame, [0, 2, 6], [1, 0.4, 0], { extrapolateRight: "clamp" });

  // Background pulses with orange
  const bgIntensity = interpolate(frame, [0, 4, 30], [1, 0.3, 0.6]);

  // Text snaps in
  const textScale = interpolate(frame, [0, 6, 12], [1.4, 1.05, 1.0], { extrapolateRight: "clamp" });
  const textOpacity = interpolate(frame, [0, 3], [0, 1], { extrapolateRight: "clamp" });

  // Glitch offset (sampled per frame)
  const glitchX = (random(`gx-${Math.floor(frame / 2)}`) - 0.5) * (frame < 12 ? 30 : 4);
  const glitchY = (random(`gy-${Math.floor(frame / 2)}`) - 0.5) * (frame < 12 ? 14 : 2);

  // Diagonal slash
  const slashScale = interpolate(frame, [0, 8], [0, 1.4], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ backgroundColor: colors.black }}>
      {/* Pulsing orange backdrop */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at center, rgba(255, 77, 0, ${bgIntensity * 0.5}), rgba(20, 0, 0, 0.95) 70%)`,
        }}
      />

      {/* Diagonal slash motion */}
      <AbsoluteFill
        style={{
          transform: `rotate(-15deg) scaleX(${slashScale})`,
          transformOrigin: "center",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: 0,
            right: 0,
            height: 120,
            background: `linear-gradient(90deg, transparent, ${colors.orange}, transparent)`,
            opacity: interpolate(frame, [4, 12, 25], [0, 1, 0]),
            transform: "translateY(-50%)",
            filter: "blur(2px)",
          }}
        />
      </AbsoluteFill>

      {/* The text */}
      <AbsoluteFill
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div
          style={{
            transform: `translate(${glitchX}px, ${glitchY}px) scale(${textScale})`,
            opacity: textOpacity,
            position: "relative",
          }}
        >
          {/* Chromatic aberration layers */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              color: "#ff0040",
              transform: "translateX(-6px)",
              mixBlendMode: "screen",
              opacity: frame < 12 ? 0.8 : 0,
              fontFamily: fonts.display,
              fontSize: 220,
              fontWeight: 900,
              letterSpacing: -4,
              lineHeight: 0.9,
              textAlign: "center",
            }}
          >
            BIS WIR
            <br />
            KAMEN.
          </div>
          <div
            style={{
              position: "absolute",
              inset: 0,
              color: "#00d4ff",
              transform: "translateX(6px)",
              mixBlendMode: "screen",
              opacity: frame < 12 ? 0.8 : 0,
              fontFamily: fonts.display,
              fontSize: 220,
              fontWeight: 900,
              letterSpacing: -4,
              lineHeight: 0.9,
              textAlign: "center",
            }}
          >
            BIS WIR
            <br />
            KAMEN.
          </div>
          <div
            style={{
              fontFamily: fonts.display,
              fontSize: 220,
              fontWeight: 900,
              color: colors.warmWhite,
              letterSpacing: -4,
              lineHeight: 0.9,
              textAlign: "center",
              position: "relative",
            }}
          >
            BIS WIR
            <br />
            KAMEN.
          </div>
        </div>
      </AbsoluteFill>

      {/* Impact flash */}
      <AbsoluteFill style={{ backgroundColor: colors.warmWhite, opacity: flashOpacity }} />

      <NoiseOverlay opacity={0.12} />
    </AbsoluteFill>
  );
};
