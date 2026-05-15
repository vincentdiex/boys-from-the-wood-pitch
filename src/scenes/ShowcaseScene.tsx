import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, spring, useVideoConfig } from "remotion";
import { colors, fonts } from "../components/theme";
import { NoiseOverlay, WoodTexture } from "../components/WoodTexture";

type Beat = {
  start: number;
  duration: number;
  title: string;
  subtitle: string;
  emoji: string;
  bg: string;
};

const BEATS: Beat[] = [
  {
    start: 0,
    duration: 30,
    title: "RÄUCHERMÄNNCHEN",
    subtitle: "mit Attitüde",
    emoji: "🪵",
    bg: "linear-gradient(135deg, #2b1810 0%, #5a3520 100%)",
  },
  {
    start: 30,
    duration: 30,
    title: "SCHWIBBOGEN",
    subtitle: "in Streetwear-Mode",
    emoji: "✦",
    bg: "linear-gradient(135deg, #1a0a30 0%, #FF4D00 100%)",
  },
  {
    start: 60,
    duration: 30,
    title: "300 JAHRE",
    subtitle: "Handwerk neu gedacht",
    emoji: "⚒",
    bg: "linear-gradient(135deg, #0A0A0A 0%, #D4A574 100%)",
  },
  {
    start: 90,
    duration: 30,
    title: "HANDMADE",
    subtitle: "in Germany",
    emoji: "✺",
    bg: "linear-gradient(135deg, #1B4332 0%, #D4A574 100%)",
  },
];

const Beat: React.FC<{ beat: Beat; localFrame: number }> = ({ beat, localFrame }) => {
  const { fps } = useVideoConfig();

  const enterScale = spring({
    frame: localFrame,
    fps,
    config: { damping: 12, stiffness: 200, mass: 0.5 },
  });

  const titleY = interpolate(localFrame, [0, 8], [80, 0], { extrapolateRight: "clamp" });
  const titleOpacity = interpolate(localFrame, [0, 6], [0, 1], { extrapolateRight: "clamp" });
  const subOpacity = interpolate(localFrame, [4, 12], [0, 1], { extrapolateRight: "clamp" });
  const exitOpacity = interpolate(
    localFrame,
    [beat.duration - 6, beat.duration],
    [1, 0.2],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill style={{ background: beat.bg, opacity: exitOpacity }}>
      <WoodTexture opacity={0.18} />

      {/* Big background symbol */}
      <AbsoluteFill
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          transform: `scale(${1 + enterScale * 0.4})`,
        }}
      >
        <div
          style={{
            fontSize: 900,
            opacity: 0.08,
            color: colors.warmWhite,
            fontWeight: 900,
          }}
        >
          {beat.emoji}
        </div>
      </AbsoluteFill>

      {/* Foreground typography */}
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          padding: 60,
        }}
      >
        <div
          style={{
            fontFamily: fonts.accent,
            fontSize: 22,
            color: colors.orange,
            letterSpacing: 6,
            textTransform: "uppercase",
            marginBottom: 30,
            opacity: titleOpacity,
            border: `2px solid ${colors.orange}`,
            padding: "10px 24px",
          }}
        >
          BOYS FROM THE WOOD
        </div>

        <div
          style={{
            fontFamily: fonts.display,
            fontSize: 160,
            fontWeight: 900,
            color: colors.warmWhite,
            letterSpacing: -3,
            lineHeight: 0.95,
            textAlign: "center",
            transform: `translateY(${titleY}px)`,
            opacity: titleOpacity,
            textShadow: "0 6px 30px rgba(0,0,0,0.5)",
          }}
        >
          {beat.title}
        </div>

        <div
          style={{
            fontFamily: fonts.body,
            fontSize: 42,
            fontStyle: "italic",
            color: colors.warmWhite,
            marginTop: 24,
            opacity: subOpacity * 0.9,
            letterSpacing: 1,
          }}
        >
          {beat.subtitle}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const ShowcaseScene: React.FC = () => {
  const frame = useCurrentFrame();

  const activeBeat = BEATS.find(
    (b) => frame >= b.start && frame < b.start + b.duration
  );

  if (!activeBeat) return null;

  return (
    <AbsoluteFill>
      <Beat beat={activeBeat} localFrame={frame - activeBeat.start} />
      <NoiseOverlay opacity={0.05} />
    </AbsoluteFill>
  );
};
