export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;

export const FONT = "Inter, 'Segoe UI', Arial, sans-serif";
export const HEAD_FONT = "'Archivo Black', Impact, sans-serif";

export const COLORS = {
  bg: "#0B0F19",
  card: "#111827",
  blue: "#3B82F6",
  green: "#10B981",
  amber: "#F59E0B",
  red: "#EF4444",
  text: "#E5E7EB",
};

export const ENABLE_SFX = true;
export const USE_VOICEOVER = false;

export const sec = (s: number) => Math.round(s * FPS);

export type Layout = "L" | "R" | "FULL";
export type Pose = "shocked" | "explaining" | "thinking" | "warning" | "thumbsup";
export type BodyKind = "props" | "cards" | "counter" | "strike" | "rows" | "checklist" | "version";

export type Scene = {
  id: number;
  from: number;
  to: number;
  layout: Layout;
  pose: Pose;
  body: BodyKind;
  props: string[];
  caption: string;
  accent: string;
  sfx: string[];
};

export const SCENES: Scene[] = [
  { id: 1, from: 0, to: 20, layout: "L", pose: "shocked", body: "props", props: ["laptop_closed.png", "spark_icon.png"], caption: "Hidden file mili? Kya aapka laptop bhi?", accent: COLORS.blue, sfx: ["pop", "bass"] },
  { id: 2, from: 20, to: 35, layout: "L", pose: "explaining", body: "cards", props: [], caption: "3 sawaal, ek ek karke", accent: COLORS.blue, sfx: ["pop"] },
  { id: 3, from: 35, to: 50, layout: "R", pose: "explaining", body: "props", props: ["lock_file.png", "key_icon.png"], caption: "Amberfinch.bin: encrypted, bina key ke band", accent: COLORS.blue, sfx: ["whoosh", "ding"] },
  { id: 4, from: 50, to: 80, layout: "L", pose: "thinking", body: "props", props: ["house_with_alarm.png", "watchman.png", "note_paper.png"], caption: "Ghar wali analogy: koi note kar raha hai", accent: COLORS.blue, sfx: ["typing", "pop"] },
  { id: 5, from: 80, to: 105, layout: "R", pose: "explaining", body: "rows", props: [], caption: "Kya collect hua", accent: COLORS.blue, sfx: ["pop"] },
  { id: 6, from: 105, to: 130, layout: "L", pose: "thinking", body: "props", props: ["closed_book.png", "lock_closed_small.png"], caption: "Chats aur files: koi saboot nahi", accent: COLORS.blue, sfx: ["whoosh"] },
  { id: 7, from: 130, to: 160, layout: "R", pose: "thinking", body: "counter", props: [], caption: "Sirf 10% se kam personal accounts", accent: COLORS.green, sfx: ["tick", "coin"] },
  { id: 8, from: 160, to: 190, layout: "L", pose: "warning", body: "strike", props: [], caption: "Viral claim #1: 16 million?", accent: COLORS.amber, sfx: ["ding", "bass"] },
  { id: 9, from: 190, to: 210, layout: "R", pose: "thinking", body: "props", props: ["keyboard.png"], caption: "Keystrokes: aadha sach", accent: COLORS.blue, sfx: ["typing"] },
  { id: 10, from: 210, to: 230, layout: "L", pose: "explaining", body: "checklist", props: [], caption: "185: check ho sakte the, collect nahi hue", accent: COLORS.blue, sfx: ["pop"] },
  { id: 11, from: 230, to: 255, layout: "R", pose: "thinking", body: "props", props: ["trash_bin.png", "app_icon_blank.png"], caption: "Engineer ne sorry kaha, check hata diya", accent: COLORS.blue, sfx: ["whoosh", "tick"] },
  { id: 12, from: 255, to: 280, layout: "L", pose: "warning", body: "props", props: ["shield_amber.png", "shield_grey.png"], caption: "Sift abhi bhi newest version mein hai", accent: COLORS.amber, sfx: ["ding", "bass"] },
  { id: 13, from: 280, to: 310, layout: "FULL", pose: "explaining", body: "version", props: ["menu_bar_mock.png"], caption: "Version check: 20.10192 ya usse upar", accent: COLORS.blue, sfx: ["typing", "pop"] },
  { id: 14, from: 310, to: 335, layout: "R", pose: "explaining", body: "props", props: ["download_arrow.png", "cookie.png"], caption: "Browser cookie: Sift ka nishan", accent: COLORS.blue, sfx: ["whoosh"] },
  { id: 15, from: 335, to: 360, layout: "L", pose: "thinking", body: "props", props: ["path_signs.png"], caption: "Aapka faisla: 3 raaste", accent: COLORS.blue, sfx: ["pop"] },
  { id: 16, from: 360, to: 375, layout: "FULL", pose: "thumbsup", body: "props", props: ["comment_bubble.png", "bell.png"], caption: "Comment mein batayein", accent: COLORS.green, sfx: ["tick", "pop"] },
];

export const TOTAL_FRAMES = sec(SCENES[SCENES.length - 1].to);

