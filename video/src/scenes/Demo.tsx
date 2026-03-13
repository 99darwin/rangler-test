import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
  staticFile,
} from "remotion";
import { Video } from "@remotion/media";
import { COLORS } from "../constants";

// Per-segment ease-in-out interpolation across named keyframes
type KF = [frame: number, value: number];

function kfInterp(frame: number, kfs: KF[]): number {
  for (let i = 0; i < kfs.length - 1; i++) {
    const [f0, v0] = kfs[i];
    const [f1, v1] = kfs[i + 1];
    if (frame >= f0 && frame <= f1) {
      const t = (frame - f0) / (f1 - f0);
      const eased = Easing.inOut(Easing.quad)(t);
      return v0 + (v1 - v0) * eased;
    }
  }
  if (frame < kfs[0][0]) return kfs[0][1];
  return kfs[kfs.length - 1][1];
}

// Camera keyframes: [frame, value]
// 6 shots × 5 seconds each = 30s (900 frames at 30fps)
// Translate % is relative to the video element size (after scaling).
// At scale=1.35, pan budget ≈ ±13% before hitting edges.
// At scale=1.55, pan budget ≈ ±16% before hitting edges.

const SCALE_KF: KF[] = [
  [0, 1.0],   // wide
  [150, 1.35], // zoom in — center
  [300, 1.35], // hold zoom — pan right
  [450, 1.35], // hold zoom — diagonal
  [600, 1.0],  // zoom out — breathe
  [750, 1.55], // zoom in deep — focus top
  [900, 1.0],  // pull back
];

const CAM_X_KF: KF[] = [
  [0, 0],
  [150, 0],
  [300, 11],   // pan right
  [450, -10],  // pan left + diagonal
  [600, 0],
  [750, 0],
  [900, 0],
];

const CAM_Y_KF: KF[] = [
  [0, 0],
  [150, 0],
  [300, 0],
  [450, 9],    // pan down
  [600, 0],
  [750, -8],   // pan up (focus top of screen)
  [900, 0],
];

const SHOT_LABELS = [
  "overview",
  "zoom",
  "pan →",
  "diagonal",
  "wide",
  "focus",
];

const TOTAL_FRAMES = 900;
const SHOT_FRAMES = 150;

export const Demo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = kfInterp(frame, SCALE_KF);
  const camX = kfInterp(frame, CAM_X_KF);
  const camY = kfInterp(frame, CAM_Y_KF);

  // Scene fade in
  const sceneOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // HUD label elements
  const hudOpacity = interpolate(frame, [20, 45], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Progress bar
  const progressWidth = interpolate(frame, [0, TOTAL_FRAMES], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Current shot number (0-indexed)
  const shotIndex = Math.min(
    Math.floor(frame / SHOT_FRAMES),
    SHOT_LABELS.length - 1
  );

  // Shot label fade: fade out old, fade in new on each shot boundary
  const shotFrame = frame % SHOT_FRAMES;
  const shotLabelOpacity = interpolate(shotFrame, [0, 15, SHOT_FRAMES - 15, SHOT_FRAMES], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{ background: "#000", opacity: sceneOpacity, overflow: "hidden" }}
    >
      {/* Camera — video with pan/zoom transform */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            transform: `scale(${scale}) translate(${camX}%, ${camY}%)`,
            transformOrigin: "center center",
          }}
        >
          <Video
            src={staticFile("recording.mov")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "top center",
            }}
            playbackRate={2}
            trimBefore={0}
            trimAfter={60 * fps}
            volume={0}
          />
        </div>

        {/* Vignette */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.55) 100%)",
            pointerEvents: "none",
          }}
        />

        {/* Top gradient for HUD readability */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 120,
            background: "linear-gradient(to bottom, rgba(0,0,0,0.6), transparent)",
            pointerEvents: "none",
          }}
        />

        {/* Bottom gradient for progress bar */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: 80,
            background: "linear-gradient(to top, rgba(0,0,0,0.7), transparent)",
            pointerEvents: "none",
          }}
        />
      </div>

      {/* HUD overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: hudOpacity,
          pointerEvents: "none",
        }}
      >
        {/* Top-left: label */}
        <div
          style={{
            position: "absolute",
            top: 40,
            left: 56,
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: COLORS.accent,
              boxShadow: `0 0 10px ${COLORS.accent}`,
            }}
          />
          <span
            style={{
              fontSize: 13,
              fontWeight: 600,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: COLORS.accent,
              fontFamily:
                "-apple-system, BlinkMacSystemFont, 'SF Pro Text', sans-serif",
            }}
          >
            See it in action
          </span>
        </div>

        {/* Top-right: shot counter + label */}
        <div
          style={{
            position: "absolute",
            top: 36,
            right: 56,
            display: "flex",
            alignItems: "center",
            gap: 10,
            opacity: shotLabelOpacity,
          }}
        >
          <span
            style={{
              fontSize: 12,
              color: COLORS.muted,
              fontFamily:
                "-apple-system, BlinkMacSystemFont, 'SF Pro Text', monospace",
              letterSpacing: "0.06em",
            }}
          >
            {SHOT_LABELS[shotIndex]}
          </span>
          <span
            style={{
              fontSize: 12,
              color: COLORS.border,
              fontFamily: "monospace",
            }}
          >
            {String(shotIndex + 1).padStart(2, "0")}&nbsp;/&nbsp;{SHOT_LABELS.length}
          </span>
        </div>

        {/* Bottom: progress bar */}
        <div
          style={{
            position: "absolute",
            bottom: 28,
            left: 56,
            right: 56,
          }}
        >
          {/* Track */}
          <div
            style={{
              width: "100%",
              height: 2,
              background: "rgba(255,255,255,0.1)",
              borderRadius: 1,
              overflow: "hidden",
            }}
          >
            {/* Fill */}
            <div
              style={{
                width: `${progressWidth}%`,
                height: "100%",
                background: COLORS.accent,
                borderRadius: 1,
              }}
            />
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
