import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, spring, useVideoConfig } from "remotion";
import { colors, fonts } from "../components/theme";
import { WoodTexture, NoiseOverlay } from "../components/WoodTexture";

export const OutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoScale = spring({
    frame,
    fps,
    config: { damping: 11, stiffness: 220, mass: 0.5 },
  });

  const taglineOpacity = interpolate(frame, [8, 18], [0, 1], { extrapolateRight: "clamp" });
  const urlOpacity = interpolate(frame, [14, 24], [0, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ backgroundColor: colors.black }}>
      <WoodTexture opacity={0.25} />

      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at center, rgba(255, 77, 0, 0.2), transparent 60%)`,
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
        {/* Logo block */}
        <div
          style={{
            transform: `scale(${0.5 + logoScale * 0.5})`,
            opacity: logoScale,
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontFamily: fonts.display,
              fontSize: 130,
              fontWeight: 900,
              color: colors.warmWhite,
              letterSpacing: -3,
              lineHeight: 0.9,
            }}
          >
            BOYS
          </div>
          <div
            style={{
              fontFamily: fonts.accent,
              fontSize: 32,
              color: colors.orange,
              letterSpacing: 8,
              margin: "8px 0",
            }}
          >
            ━ FROM THE ━
          </div>
          <div
            style={{
              fontFamily: fonts.display,
              fontSize: 130,
              fontWeight: 900,
              color: colors.wood,
              letterSpacing: -3,
              lineHeight: 0.9,
            }}
          >
            WOOD
          </div>
        </div>

        {/* Tagline */}
        <div
          style={{
            fontFamily: fonts.body,
            fontSize: 36,
            color: colors.smoke,
            marginTop: 60,
            fontStyle: "italic",
            opacity: taglineOpacity,
            letterSpacing: 1,
            textAlign: "center",
          }}
        >
          Der heisse Scheiss<br />aus dem Erzgebirge.
        </div>

        {/* URL */}
        <div
          style={{
            fontFamily: fonts.accent,
            fontSize: 34,
            color: colors.warmWhite,
            marginTop: 60,
            letterSpacing: 4,
            opacity: urlOpacity,
            borderTop: `2px solid ${colors.orange}`,
            borderBottom: `2px solid ${colors.orange}`,
            padding: "12px 32px",
          }}
        >
          boysfromthewood.de
        </div>
      </AbsoluteFill>

      <NoiseOverlay opacity={0.07} />
    </AbsoluteFill>
  );
};
