import type { ReactNode } from "react";

type IconProps = { size?: number; stroke?: number };

function Line({ size = 20, stroke = 1.8, children }: IconProps & { children: ReactNode }) {
  return (
    <svg
      className="icon"
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export const ArrowRight = () => (
  <Line size={18}>
    <path d="M4 10h12M11 5l5 5-5 5" />
  </Line>
);
export const ArrowLeft = () => (
  <Line size={18}>
    <path d="M16 10H4M9 5l-5 5 5 5" />
  </Line>
);
export const ArrowUpRight = () => (
  <Line size={16}>
    <path d="M6 14l8-8M7.5 6H14v6.5" />
  </Line>
);
export const Plus = () => (
  <Line>
    <path d="M10 4v12M4 10h12" />
  </Line>
);
export const Table = () => (
  <Line size={24}>
    <rect x="3" y="3.5" width="14" height="13" rx="2" />
    <path d="M3 8h14M8 8v8.5" />
  </Line>
);
export const Devices = () => (
  <Line size={24}>
    <rect x="2.5" y="4" width="11" height="8.5" rx="1.5" />
    <path d="M6 16h4" />
    <rect x="13" y="8" width="4.5" height="8.5" rx="1.2" fill="#fff" />
  </Line>
);
export const Speech = () => (
  <Line size={24}>
    <path d="M3.5 5.5A1.5 1.5 0 0 1 5 4h10a1.5 1.5 0 0 1 1.5 1.5v6A1.5 1.5 0 0 1 15 13H9l-3.5 3v-3H5a1.5 1.5 0 0 1-1.5-1.5z" />
  </Line>
);
export const LinkedIn = () => (
  <Line size={15} stroke={2.2}>
    <path d="M4.5 8.5V16M4.5 4.5v.1M9 16V8.5M9 11.5c0-4 6.500-4 6.500 0V16" />
  </Line>
);
export const Code = () => (
  <Line size={15} stroke={2.2}>
    <path d="M7 5L2.5 10 7 15M13 5l4.5 5L13 15" />
  </Line>
);
export const Chat = () => (
  <Line size={15} stroke={2}>
    <path d="M3 17l1.2-3.8A7 7 0 1 1 7 16z" />
  </Line>
);
export const Mail = () => (
  <Line size={15} stroke={2}>
    <rect x="2.5" y="4.5" width="15" height="11" rx="2" />
    <path d="M3 6l7 5 7-5" />
  </Line>
);

const badge = Array.from({ length: 24 }, (_, i) => {
  const angle = (i * Math.PI) / 12;
  const radius = i % 2 ? 8.9 : 11;
  return `${(12 + radius * Math.sin(angle)).toFixed(2)} ${(12 - radius * Math.cos(angle)).toFixed(2)}`;
}).join("L");

export const Tick = ({ size }: { size: number }) => (
  <svg className="icon" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
    <path d={`M${badge}z`} fill="#1D9BF0" stroke="#1D9BF0" strokeWidth="1.6" strokeLinejoin="round" />
    <path
      d="M7.6 12.4l3 3 5.8-6.2"
      fill="none"
      stroke="#fff"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const Star = () => (
  <svg
    className="icon"
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="#F4661B"
    stroke="#F4661B"
    strokeWidth="1.6"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M12 2.500l2.900 6.200 6.800.8-5 4.600 1.300 6.700L12 17.500l-6 3.300 1.300-6.700-5-4.600 6.800-.8z" />
  </svg>
);

const leaves = [
  [25, 52, 62],
  [17, 46, 40],
  [11, 38, 18],
  [8, 29, 0],
  [9, 20, -18],
  [13, 12, -38],
] as const;

export const Laurel = ({ flip = false }: { flip?: boolean }) => (
  <svg
    className="icon laurel"
    width="34"
    height="58"
    viewBox="0 0 34 58"
    fill="#A9A9B0"
    aria-hidden="true"
    style={flip ? { transform: "scaleX(-1)" } : undefined}
  >
    {leaves.map(([x, y, r]) => (
      <g key={y}>
        <ellipse cx={x} cy={y} rx="3" ry="6.2" transform={`rotate(${-r - 28} ${x} ${y})`} />
        <ellipse cx={x + 7} cy={y - 3} rx="2.6" ry="5.4" transform={`rotate(${50 - r} ${x + 7} ${y - 3})`} />
      </g>
    ))}
  </svg>
);

export const Claude = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    stroke="#D97757"
    strokeWidth="1.7"
    strokeLinecap="round"
    aria-hidden="true"
  >
    <path d="M8 1.5v13M1.5 8h13M3.4 3.4l9.2 9.2M12.6 3.4l-9.2 9.2" />
  </svg>
);
export const ChatGPT = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#111113" strokeWidth="1.2" aria-hidden="true">
    {[0, 60, 120].map((a) => (
      <rect key={a} x="4.6" y="1.2" width="6.8" height="13.6" rx="3.4" transform={`rotate(${a} 8 8)`} />
    ))}
  </svg>
);
export const Gemini = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="#111113" aria-hidden="true">
    <path d="M8 .8c.6 4.200 3 6.600 7.200 7.200-4.200.6-6.600 3-7.200 7.200C7.400 11 5 8.600.8 8 5 7.400 7.400 5 8 .8z" />
  </svg>
);

export const CoreWorksMark = () => (
  <svg width="21" height="33" viewBox="0 0 21 33" aria-hidden="true">
    <path d="M0 22.5V10.5a10.5 10.5 0 0 1 21 0h-6.100a4.400 4.400 0 0 0-8.800 0v12z" fill="#3F3F45" />
    <path d="M0 22.5a10.5 10.5 0 0 0 21 0h-6.100a4.400 4.400 0 0 1-8.800 0z" fill="#A3A3A9" />
    <circle cx="10.5" cy="16.5" r="3.2" fill="#F2B84B" />
  </svg>
);
