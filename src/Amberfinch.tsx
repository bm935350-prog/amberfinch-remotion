import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { COLORS, ENABLE_SFX, SCENES, Scene, USE_VOICEOVER, sec } from "./config";
import { BodyRenderer, Caption } from "./Bodies";
import { Host } from "./Host";
import { Flash, ZoomPush } from "./motion";

const Background: React.FC = () => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse at center, #0F1629 0%, ${COLORS.bg} 70%)` }}>
    <AbsoluteFill
      style={{
        backgroundImage:
          "linear-gradient(rgba(59,130,246,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.08) 1px, transparent 1px)",
        backgroundSize: "80px 80px",
      }}
    />
  </AbsoluteFill>
);

const SceneView: React.FC<{ scene: Scene }> = ({ scene }) => {
  const box =
    scene.layout === "FULL"
      ? { left: 0, top: 120, width: 1920, height: 620 }
      : { left: scene.layout === "L" ? 560 : 60, top: 150, width: 1300, height: 800 };

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <ZoomPush duration={sec(scene.to - scene.from)} from={1} to={1.05}>
        <div style={{ position: "absolute", ...box }}>
          <BodyRenderer kind={scene.body} props={scene.props} />
        </div>
      </ZoomPush>
      <Caption text={scene.caption} />
      <Host pose={scene.pose} side={scene.layout} delay={4} />
      <Flash color={scene.accent} peak={0.2} />
    </AbsoluteFill>
  );
};

export const Amberfinch: React.FC = () => (
  <AbsoluteFill style={{ background: COLORS.bg, overflow: "hidden" }}>
    <Background />
    {SCENES.map((scene) => {
      const from = sec(scene.from);
      const duration = sec(scene.to) - from;
      return (
        <Sequence key={scene.id} from={from} durationInFrames={duration}>
          <SceneView scene={scene} />
          {ENABLE_SFX &&
            scene.sfx.map((name, i) => {
              const sfxFrom = Math.min(i * 18, Math.max(0, duration - 1));
              const sfxDuration = Math.max(1, duration - sfxFrom);
              return (
                <Sequence key={`${name}-${i}`} from={sfxFrom} durationInFrames={sfxDuration}>
                  <Audio src={staticFile(`sfx/${name}.wav`)} volume={0.5} />
                </Sequence>
              );
            })}
        </Sequence>
      );
    })}
    {USE_VOICEOVER && <Audio src={staticFile("voiceover.wav")} />}
  </AbsoluteFill>
);

