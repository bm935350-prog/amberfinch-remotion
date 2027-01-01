import React from "react";
import { Composition } from "remotion";
import { Amberfinch } from "./Amberfinch";
import { FPS, WIDTH, HEIGHT, TOTAL_FRAMES } from "./config";

export const RemotionRoot: React.FC = () => (
  <Composition
    id="Amberfinch"
    component={Amberfinch}
    durationInFrames={TOTAL_FRAMES}
    fps={FPS}
    width={WIDTH}
    height={HEIGHT}
  />
);

