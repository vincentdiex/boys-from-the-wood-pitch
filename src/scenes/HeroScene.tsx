import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { colors, fonts } from "../components/theme";
import { WoodTexture, NoiseOverlay } from "../components/WoodTexture";

export const HeroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // Slow Ken Burns zoom
  const zoom = interpolate(frame, [0, durationInFrames], [1.0, 1.12]);

  // Light ray sweep
  const raySweep = interpolate(frame, [0, durationInFrames], [-100, 200]);

  // Title fades in
  const titleOpacity = interpolate(frame, [10, 25], [0, 1], { extrapolateRight: "clamp" });
  const titleY = interpolate(frame, [10, 30], [40, 0], { extrapolateRight: "clamp" });

  const line2Opacity = interpolate(frame, [25, 45], [0, 1], { extrapolateRight: "clamp" });
  const line2Y = interpolate(frame, [25, 50], [40, 0], { extrapolateRight: "clamp" });

  const accentOpacity = interpolate(frame, [50, 70], [0, 1], { extrapolateRight: "clamp" });

  // Fade out at end
  const exitOpacity = interpolate(
    frame,
    [durationInFrames - 8, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp" }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: "#1a0f08", opacity: exitOpacity }}>
      <AbsoluteFill style={{ transform: `scale(${zoom})`, transformOrigin: "center" }}>
        <WoodTexture opacity={0.5} />

        {/* Dramatic backlight */}
        <AbsoluteFill
          style={{
            background: `radial-gradient(ellipse at 50% 30%, rgba(255, 170, 80, 0.35), transparent 55%)`,
          }}
        />

        {/* Light ray sweep */}
        <div
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: `${raySweep}%`,
            width: 220,
            background:
              "linear-gradient(90deg, transparent, rgba(255, 200, 120, 0.18), transparent)",
            transform: "rotate(15deg) scaleY(1.5)",
            filter: "blur(20px)",
          }}
        />

        <AbsoluteFill
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            padding: 60,
          }}
        >
          {/* Top accent */}
          <div
            style={{
              fontFamily: fonts.accent,
              fontSize: 24,
              color: colors.wood,
              letterSpacing: 10,
              textTransform: "uppercase",
              marginBottom: 50,
              opacity: titleOpacity * 0.8,
            }}
          >
            ━━━ Erzgebirge × Streetwear ━━━
          </div>

          <div
            style={{
              fontFamily: fonts.display,
              fontSize: 200,
              fontWeight: 900,
              color: colors.warmWhite,
              letterSpacing: -5,
              lineHeight: 0.88,
              textAlign: "center",
              transform: `translateY(${titleY}px)`,
              opacity: titleOpacity,
              textShadow: "0 6px 40px rgba(0,0,0,0.7)",
            }}
          >
            TRADITION.
          </div>

          <div
            style={{
              fontFamily: fonts.display,
              fontSize: 200,
              fontWeight: 900,
              color: colors.orange,
              letterSpacing: -5,
              lineHeight: 0.88,
              textAlign: "center",
              transform: `translateY(${line2Y}px)`,
              opacity: line2Opacity,
              textShadow: "0 6px 40px rgba(255, 77, 0, 0.4)",
              marginTop: 12,
            }}
          >
            REBELLIERT.
          </div>

          <div
            style={{
              fontFamily: fonts.body,
              fontSize: 38,
              color: colors.smoke,
              marginTop: 50,
              fontStyle: "italic",
              opacity: accentOpacity,
              letterSpacing: 1,
              textAlign: "center",
              maxWidth: 900,
              lineHeight: 1.3,
            }}
          >
            300 Jahre Handwerk.<br />
            Neu interpretiert.
          </div>
        </AbsoluteFill>

        <NoiseOverlay opacity={0.07} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
