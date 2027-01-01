import React from "react";
import { Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Layout, Pose } from "./config";
import { useSpring } from "./motion";

export const Host: React.FC<{ pose: Pose; side: Layout; delay?: number }> = ({ pose, side, delay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = useSpring(delay, 10, 160);
  const breathe = Math.sin((frame / fps) * 2.5) * 6;

  const pos: React.CSSProperties =
    side === "FULL" ? { left: "50%", marginLeft: -150, bottom: 40, width: 300 }
    : side === "L" ? { left: 60, bottom: 40, width: 460 }
    : { right: 60, bottom: 40, width: 460 };

  return (
    <div
      style={{
        position: "absolute",
        ...pos,
        transform: `translateY(${breathe + (1 - enter) * 120}px) scale(${0.6 + 0.4 * Math.max(0, enter)})`,
        transformOrigin: "bottom center",
      }}
    >
      <Img src={staticFile(`host/${pose}.png`)} style={{ width: "100%" }} />
    </div>
  );
};

