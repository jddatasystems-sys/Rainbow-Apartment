export const C = {
  navy: "#050A1F",
  navy2: "#0B1538",
  gold: "#C9A227",
  gold2: "#F1D58A",
  textGold: "#F1D58A",
  textGoldSoft: "rgba(241,213,138,.82)",
  borderGold: "rgba(201,162,39,.30)",
  borderGoldSoft: "rgba(201,162,39,.18)",
  cardBg: "rgba(11,21,56,.42)",
  cardBgStrong: "rgba(11,21,56,.58)",
  glass: "blur(12px)",
};

export const ease = [0.22, 1, 0.36, 1];

export const staggerWrap = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.06 } },
};

export const reveal = {
  hidden: { opacity: 0, y: 18, filter: "blur(12px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, ease } },
};

export const fromLeft = {
  hidden: { opacity: 0, x: -44, y: 10, filter: "blur(12px)" },
  show: { opacity: 1, x: 0, y: 0, filter: "blur(0px)", transition: { duration: 0.9, ease } },
};

export const fromRight = {
  hidden: { opacity: 0, x: 44, y: 10, filter: "blur(12px)" },
  show: { opacity: 1, x: 0, y: 0, filter: "blur(0px)", transition: { duration: 0.9, ease } },
};

export const titleRotate = {
  hidden: { opacity: 0, y: 18, rotate: -1.3, filter: "blur(14px)" },
  show: { opacity: 1, y: 0, rotate: 0, filter: "blur(0px)", transition: { duration: 0.95, ease } },
};

export const hoverLift = {
  y: -10,
  scale: 1.01,
  transition: { duration: 0.25, ease },
};

export const cardStyle = {
  border: `1px solid ${C.borderGold}`,
  background: `linear-gradient(180deg, ${C.cardBgStrong}, ${C.cardBg})`,
  boxShadow: "0 18px 70px rgba(0,0,0,.32)",
  backdropFilter: C.glass,
  WebkitBackdropFilter: C.glass,
};

export const subtleDivider = { background: "rgba(201,162,39,.12)" };
