import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS } from "../constants";

const TAGLINE = "Your models, your rules.";

export const Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Logo icon spring entrance
  const logoScale = spring({
    frame,
    fps,
    config: { damping: 20, stiffness: 200 },
    durationInFrames: 20,
  });

  // "rangler" text slides up
  const titleY = interpolate(
    spring({ frame: frame - 10, fps, config: { damping: 200 } }),
    [0, 1],
    [40, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const titleOpacity = interpolate(frame, [10, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Badge slides in from right
  const badgeX = interpolate(
    spring({ frame: frame - 25, fps, config: { damping: 200 } }),
    [0, 1],
    [60, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const badgeOpacity = interpolate(frame, [25, 45], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Tagline typewriter
  const typewriterProgress = interpolate(frame, [50, 110], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const visibleChars = Math.floor(typewriterProgress * TAGLINE.length);
  const taglineText = TAGLINE.slice(0, visibleChars);
  const showCursor = frame < 120 && Math.floor(frame / 15) % 2 === 0;

  // Subtitle fade in
  const subtitleOpacity = interpolate(frame, [100, 135], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const subtitleY = interpolate(frame, [100, 135], [20, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: COLORS.bg,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
      }}
    >
      {/* Subtle grid background */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `linear-gradient(${COLORS.border} 1px, transparent 1px), linear-gradient(90deg, ${COLORS.border} 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
          opacity: 0.3,
        }}
      />

      {/* Centered content */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 24,
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Logo row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
          }}
        >
          {/* Logo icon */}
          <div
            style={{
              width: 56,
              height: 56,
              background: COLORS.accent,
              borderRadius: 14,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 28,
              transform: `scale(${logoScale})`,
              boxShadow: `0 0 40px rgba(255, 107, 53, 0.4)`,
            }}
          >
            ⚙
          </div>

          {/* rangler text */}
          <div
            style={{
              fontSize: 64,
              fontWeight: 700,
              letterSpacing: "-0.04em",
              color: COLORS.text,
              fontFamily:
                "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Helvetica Neue', sans-serif",
              opacity: titleOpacity,
              transform: `translateY(${titleY}px)`,
            }}
          >
            rangler
          </div>

          {/* Badge */}
          <div
            style={{
              fontSize: 14,
              background: COLORS.accentDim,
              color: COLORS.accent,
              border: `1px solid ${COLORS.accentBorder}`,
              padding: "4px 14px",
              borderRadius: 100,
              letterSpacing: "0.08em",
              fontWeight: 500,
              fontFamily:
                "-apple-system, BlinkMacSystemFont, 'SF Pro Text', sans-serif",
              opacity: badgeOpacity,
              transform: `translateX(${badgeX}px)`,
              marginTop: 8,
            }}
          >
            Mac Native
          </div>
        </div>

        {/* Tagline */}
        <div
          style={{
            fontSize: 52,
            fontWeight: 700,
            letterSpacing: "-0.04em",
            color: COLORS.text,
            fontFamily:
              "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Helvetica Neue', sans-serif",
            lineHeight: 1.1,
            textAlign: "center",
          }}
        >
          {taglineText.slice(0, taglineText.indexOf(",") + 1)}
          {taglineText.length > taglineText.indexOf(",") + 1 && (
            <>
              <br />
              <span style={{ color: COLORS.accent }}>
                {taglineText.slice(taglineText.indexOf(",") + 1).trim()}
              </span>
            </>
          )}
          {showCursor && (
            <span
              style={{
                color: COLORS.accent,
                opacity: 0.8,
                fontWeight: 300,
              }}
            >
              |
            </span>
          )}
        </div>

        {/* Subtitle */}
        <div
          style={{
            fontSize: 20,
            color: COLORS.muted,
            maxWidth: 620,
            textAlign: "center",
            lineHeight: 1.7,
            fontFamily:
              "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Helvetica Neue', sans-serif",
            opacity: subtitleOpacity,
            transform: `translateY(${subtitleY}px)`,
          }}
        >
          Lightweight, Mac-native model harness. No cloud overhead, no vendor
          lock-in, no unnecessary abstractions.
        </div>
      </div>
    </AbsoluteFill>
  );
};
