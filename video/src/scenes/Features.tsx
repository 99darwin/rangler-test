import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS } from "../constants";

const FEATURES = [
  {
    icon: "⚡",
    title: "Native performance",
    desc: "Built for Apple Silicon. Uses Metal and the OS where it can — no Docker, no overhead.",
  },
  {
    icon: "🔀",
    title: "Model agnostic",
    desc: "Swap models in and out. Local weights, remote APIs, or a mix — you control the routing.",
  },
  {
    icon: "🎯",
    title: "Purpose-built",
    desc: "Not a product. Built for one person's workflow. Fast iteration over polish.",
  },
  {
    icon: "👁",
    title: "Full visibility",
    desc: "See every token, latency, and cost. No black boxes. Own your inference loop.",
  },
] as const;

const FRAMES_PER_FEATURE = 80;
const STAGGER = 60;

type FeatureCardProps = {
  icon: string;
  title: string;
  desc: string;
  startFrame: number;
};

const FeatureCard: React.FC<FeatureCardProps> = ({
  icon,
  title,
  desc,
  startFrame,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = frame - startFrame;

  const progress = spring({
    frame: localFrame,
    fps,
    config: { damping: 20, stiffness: 150 },
    durationInFrames: FRAMES_PER_FEATURE,
  });

  const opacity = interpolate(localFrame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const translateY = interpolate(progress, [0, 1], [60, 0]);

  const iconScale = spring({
    frame: localFrame - 10,
    fps,
    config: { damping: 12, stiffness: 180 },
    durationInFrames: 30,
  });

  if (localFrame < 0) return null;

  return (
    <div
      style={{
        background: COLORS.surface,
        border: `1px solid ${COLORS.border}`,
        borderRadius: 16,
        padding: "36px 40px",
        opacity,
        transform: `translateY(${translateY}px)`,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Accent top border line */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 2,
          background: `linear-gradient(90deg, ${COLORS.accent}, transparent)`,
          opacity: progress,
        }}
      />

      <div style={{ fontSize: 40, transform: `scale(${iconScale})`, marginBottom: 16 }}>
        {icon}
      </div>
      <div
        style={{
          fontSize: 22,
          fontWeight: 600,
          color: COLORS.text,
          letterSpacing: "-0.02em",
          marginBottom: 10,
          fontFamily:
            "-apple-system, BlinkMacSystemFont, 'SF Pro Display', sans-serif",
        }}
      >
        {title}
      </div>
      <div
        style={{
          fontSize: 17,
          color: COLORS.muted,
          lineHeight: 1.6,
          fontFamily:
            "-apple-system, BlinkMacSystemFont, 'SF Pro Text', sans-serif",
        }}
      >
        {desc}
      </div>
    </div>
  );
};

export const Features: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = interpolate(frame, [0, 25], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const titleY = interpolate(frame, [0, 25], [-20, 0], {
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
        padding: "60px 80px",
        gap: 40,
      }}
    >
      {/* Section label */}
      <div
        style={{
          fontSize: 13,
          fontWeight: 600,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          color: COLORS.accent,
          fontFamily:
            "-apple-system, BlinkMacSystemFont, 'SF Pro Text', sans-serif",
          opacity: titleOpacity,
          transform: `translateY(${titleY}px)`,
        }}
      >
        What it does
      </div>

      {/* Feature grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 24,
          width: "100%",
          maxWidth: 1400,
        }}
      >
        {FEATURES.map((feature, i) => (
          <FeatureCard
            key={feature.title}
            {...feature}
            startFrame={i * STAGGER}
          />
        ))}
      </div>
    </AbsoluteFill>
  );
};
