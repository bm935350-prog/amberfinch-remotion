import React from "react";
import { Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BodyKind, COLORS, FONT, HEAD_FONT } from "./config";
import { Counter, FlipCard, GlowPulse, ParticleBurst, PathDraw, PopIn, Shake, SpotlightList, useSpring } from "./motion";

const panel: React.CSSProperties = {
  position: "relative",
  background: COLORS.card,
  borderRadius: 28,
  padding: "36px 44px",
  color: COLORS.text,
  fontFamily: FONT,
  fontSize: 42,
  fontWeight: 700,
  boxShadow: "0 20px 60px rgba(0,0,0,0.45)",
  border: "2px solid rgba(59,130,246,0.25)",
};

export const FloatProp: React.FC<{ file: string; width?: number; delay?: number }> = ({ file, width = 300, delay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = useSpring(delay, 12, 170);
  const float = Math.sin((frame / fps) * 2 + delay) * 10;
  return (
    <div
      style={{
        width,
        maxHeight: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `translateY(${float + (1 - enter) * 80}px) scale(${Math.max(0, enter)})`,
        opacity: Math.min(1, Math.max(0, enter)),
      }}
    >
      <Img src={staticFile(`props/${file}`)} style={{ width: "100%", maxHeight: "100%", objectFit: "contain" }} />
    </div>
  );
};

export const PropGrid: React.FC<{ props: string[]; size?: number }> = ({ props, size = 300 }) => (
  <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center", gap: 40, width: "100%", height: "100%" }}>
    {props.map((file, i) => (
      <FloatProp key={file} file={file} width={size} delay={i * 8} />
    ))}
    <ParticleBurst start={10} x="50%" y="50%" />
  </div>
);

const CardsBody: React.FC = () => {
  const labels = ["Laptop?", "Data?", "Risk?"];
  return (
    <div style={{ display: "flex", gap: 40, height: "100%", alignItems: "center", justifyContent: "center" }}>
      {labels.map((label, i) => (
        <FlipCard
          key={label}
          start={i * 30}
          duration={24}
          front={
            <div style={{ ...panel, width: 380, height: 420, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: HEAD_FONT, fontSize: 200, color: COLORS.blue }}>
              ?
            </div>
          }
          back={
            <div style={{ ...panel, width: 380, height: 420, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center" }}>
              {label}
            </div>
          }
        />
      ))}
    </div>
  );
};

const CounterBody: React.FC = () => {
  const frame = useCurrentFrame();
  const days = Array.from({ length: 13 }, (_, i) => 15 + i);
  return (
    <div style={{ height: "100%", display: "flex", gap: 60, alignItems: "center", justifyContent: "center" }}>
      <PopIn>
        <div style={{ ...panel, width: 520, textAlign: "center" }}>
          <div style={{ fontFamily: HEAD_FONT, fontSize: 190, color: COLORS.green }}>
            <Counter to={10} prefix="< " suffix="%" start={10} duration={60} />
          </div>
          <div>personal accounts (Anthropic ke mutabik)</div>
        </div>
      </PopIn>
      <div style={{ ...panel, display: "grid", gridTemplateColumns: "repeat(7, 70px)", gap: 14 }}>
        {days.map((d, i) => {
          const on = frame >= 10 + i * 6;
          return (
            <div
              key={d}
              style={{
                height: 70,
                borderRadius: 14,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: on ? COLORS.blue : "#1F2937",
                color: COLORS.text,
                fontSize: 28,
              }}
            >
              {d}
            </div>
          );
        })}
      </div>
    </div>
  );
};

const StrikeBody: React.FC = () => (
  <div style={{ height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <PopIn>
      <Shake start={35} intensity={8}>
        <div style={{ ...panel, width: 900, textAlign: "center" }}>
          <div style={{ fontFamily: HEAD_FONT, fontSize: 200, color: COLORS.text }}>16M</div>
          <div style={{ fontSize: 36, color: COLORS.amber }}>ye estimate tha, Anthropic ka official number nahi</div>
          <PathDraw d="M 8 55 L 92 45" start={20} duration={25} color={COLORS.red} width={10} />
        </div>
      </Shake>
    </PopIn>
  </div>
);

const RowsBody: React.FC = () => {
  const rows = [
    "Device ID (scrambled)",
    "Hardware: chip aur memory",
    "Disk encryption on hai?",
    "Antivirus on hai?",
    "VPN aur city",
  ];
  return (
    <div style={{ height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ width: 1000 }}>
        <SpotlightList framesPerItem={50} items={rows.map((t) => <div key={t} style={{ fontSize: 40, color: COLORS.text, fontFamily: FONT }}>{t}</div>)} />
      </div>
    </div>
  );
};

const ChecklistBody: React.FC = () => {
  const rows = [
    "185 cheezein: check ho sakti thi",
    "Windows test report: 136",
    "Ek real session mein: 26 maange gaye",
  ];
  return (
    <div style={{ height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ width: 1000 }}>
        <SpotlightList framesPerItem={60} items={rows.map((t) => <div key={t} style={{ fontSize: 40, color: COLORS.text, fontFamily: FONT }}>{t}</div>)} />
      </div>
    </div>
  );
};

const VersionBody: React.FC<{ props: string[] }> = ({ props }) => (
  <div style={{ height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-between", gap: 24 }}>
    <div style={{ height: 300, width: "100%", overflow: "hidden" }}>
      <PropGrid props={props} size={420} />
    </div>
    <GlowPulse color={COLORS.blue}>
      <div style={{ ...panel, fontFamily: HEAD_FONT, fontSize: 120, color: COLORS.blue, textAlign: "center" }}>
        <div style={{ fontFamily: FONT, fontSize: 36, color: COLORS.text }}>Version</div>
        <Counter to={10192} prefix="20." duration={60} start={20} />
      </div>
    </GlowPulse>
  </div>
);

export const BodyRenderer: React.FC<{ kind: BodyKind; props: string[] }> = ({ kind, props }) => {
  switch (kind) {
    case "cards":
      return <CardsBody />;
    case "counter":
      return <CounterBody />;
    case "strike":
      return <StrikeBody />;
    case "rows":
      return <RowsBody />;
    case "checklist":
      return <ChecklistBody />;
    case "version":
      return <VersionBody props={props} />;
    default:
      return <PropGrid props={props} />;
  }
};

export const Caption: React.FC<{ text: string }> = ({ text }) => (
  <PopIn style={{ position: "absolute", top: 40, left: 60, right: 60, textAlign: "center" }}>
    <div
      style={{
        display: "inline-block",
        fontFamily: FONT,
        fontSize: 52,
        fontWeight: 800,
        color: COLORS.text,
        background: "rgba(17,24,39,0.85)",
        padding: "18px 36px",
        borderRadius: 24,
      }}
    >
      {text}
    </div>
  </PopIn>
);

