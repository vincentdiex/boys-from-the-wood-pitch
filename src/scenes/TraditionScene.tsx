import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { colors, fonts } from "../components/theme";
import { WoodTexture, NoiseOverlay } from "../components/WoodTexture";

export const TraditionScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const opacity = interpolate(frame, [0, 15, durationInFrames - 8, durationInFrames], [0, 1, 1, 0]);
  const scale = interpolate(frame, [0, durationInFrames], [1.0, 1.08]);
  const wordOpacity = interpolate(frame, [20, 35], [0, 1], { extrapolateRight: "clamp" });
  const wordY = interpolate(frame, [20, 40], [20, 0], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ backgroundColor: "#1a0f08", opacity }}>
      <AbsoluteFill style={{ transform: `scale(${scale})`, transformOrigin: "center" }}>
        <WoodTexture opacity={0.7} />

        <AbsoluteFill
          style={{
            background: "radial-gradient(ellipse at center, rgba(255, 140, 60, 0.18), transparent 65%)",
          }}
        />

        <AbsoluteFill
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            padding: 80,
          }}
        >
          <div
            style={{
              fontFamily: fonts.accent,
              fontSize: 28,
              color: colors.wood,
              letterSpacing: 8,
              textTransform: "uppercase",
              opacity: wordOpacity * 0.7,
              marginBottom: 24,
            }}
          >
            Erzgebirge
          </div>

          <div
            style={{
              fontFamily: fonts.display,
              fontSize: 280,
              fontWeight: 900,
              color: colors.warmWhite,
              letterSpacing: -6,
              lineHeight: 0.9,
              transform: `translateY(${wordY}px)`,
              opacity: wordOpacity,
              textShadow: "0 4px 20px rgba(0,0,0,0.6)",
            }}
          >
            SEIT
            <br />
            1700.
          </div>

          <div
            style={{
              fontFamily: fonts.body,
              fontSize: 36,
              color: colors.smoke,
              marginTop: 40,
              fontStyle: "italic",
              opacity: interpolate(frame, [35, 55], [0, 0.8], { extrapolateRight: "clamp" }),
              letterSpacing: 1,
            }}
          >
            Das gleiche Lied.
          </div>
        </AbsoluteFill>

        <NoiseOverlay opacity={0.06} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
