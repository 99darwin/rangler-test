import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS } from "../constants";

export const Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const totalFrames = 4 * fps; // 4 seconds

  // Logo entrance
  const logoScale = spring({
    frame: frame - 5,
    fps,
    config: { damping: 20, stiffness: 200 },
    durationInFrames: 25,
  });

  // Quote fade in
  const quoteOpacity = interpolate(frame, [20, 55], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const quoteY = interpolate(frame, [20, 55], [30, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Footer text
  const footerOpacity = interpolate(frame, [55, 80], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Fade to black at end
  const fadeOut = interpolate(frame, [totalFrames - 20, totalFrames], [0, 1], {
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
        gap: 32,
      }}
    >
      {/* Subtle radial glow */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(ellipse 800px 600px at center, rgba(255,107,53,0.05) 0%, transparent 70%)`,
        }}
      />

      {/* Logo */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 18,
          transform: `scale(${logoScale})`,
          position: "relative",
          zIndex: 1,
        }}
      >
        <div
          style={{
            width: 64,
            height: 64,
            background: COLORS.accent,
            borderRadius: 16,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 32,
            boxShadow: `0 0 48px rgba(255, 107, 53, 0.5)`,
          }}
        >
          ⚙
        </div>
        <div
          style={{
            fontSize: 72,
            fontWeight: 700,
            letterSpacing: "-0.04em",
            color: COLORS.text,
            fontFamily:
              "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Helvetica Neue', sans-serif",
          }}
        >
          rangler
        </div>
      </div>

      {/* Philosophy quote */}
      <div
        style={{
          fontSize: 22,
          color: COLORS.muted,
          maxWidth: 740,
          textAlign: "center",
          lineHeight: 1.8,
          fontFamily:
            "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Helvetica Neue', sans-serif",
          opacity: quoteOpacity,
          transform: `translateY(${quoteY}px)`,
          position: "relative",
          zIndex: 1,
        }}
      >
        "A fast, honest loop between idea and inference.
        <br />
        No telemetry. No accounts. No SaaS."
      </div>

      {/* Footer */}
      <div
        style={{
          fontSize: 14,
          color: COLORS.border,
          letterSpacing: "0.08em",
          fontFamily:
            "-apple-system, BlinkMacSystemFont, 'SF Pro Text', sans-serif",
          opacity: footerOpacity,
          position: "relative",
          zIndex: 1,
        }}
      >
        personal tooling · not for distribution
      </div>

      {/* Fade to black overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "#000",
          opacity: fadeOut,
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
