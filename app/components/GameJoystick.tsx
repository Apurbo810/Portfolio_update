"use client";
import { motion } from "framer-motion";
import { useState, type ReactNode, type KeyboardEvent } from "react";

const GOLD = "#c49e61";

type KeyProps = {
  name: string;
  active: string;
  setActive: (name: string) => void;
  children: ReactNode;
};

// Every control shares the same press, release and keyboard behaviour
function Key({ name, active, setActive, children }: KeyProps) {
  const release = () => setActive("");
  const isKey = (e: KeyboardEvent) => e.key === "Enter" || e.key === " ";

  return (
    <motion.g
      role="button"
      tabIndex={0}
      aria-label={name}
      animate={{ scale: active === name ? 0.88 : 1 }}
      transition={{ type: "spring", stiffness: 600, damping: 25 }}
      onPointerDown={() => setActive(name)}
      onPointerUp={release}
      onPointerLeave={release}
      onPointerCancel={release}
      onKeyDown={(e) => {
        if (!isKey(e)) return;
        e.preventDefault();
        setActive(name);
      }}
      onKeyUp={release}
      onBlur={release}
      className="cursor-pointer outline-none focus-visible:[filter:drop-shadow(0_0_6px_#c49e61)]"
    >
      {children}
    </motion.g>
  );
}

const arrows = [
  { name: "up", angle: 0 },
  { name: "right", angle: 90 },
  { name: "down", angle: 180 },
  { name: "left", angle: 270 },
];

const faces = [
  { name: "triangle", x: 425, y: 115, color: "#6fcf97", icon: <path d="M0 -9 L9 7 H-9 Z" /> },
  { name: "circle", x: 465, y: 155, color: "#eb7a6f", icon: <circle r="8.5" /> },
  { name: "cross", x: 425, y: 195, color: "#8fb4ee", icon: <path d="M-7 -7 L7 7 M7 -7 L-7 7" /> },
  { name: "square", x: 385, y: 155, color: "#d99ad0", icon: <rect x="-7.5" y="-7.5" width="15" height="15" /> },
];

export default function GameJoystick() {
  const [active, setActive] = useState("");
  const bind = { active, setActive };

  return (
    <div className="w-full max-w-[600px] mx-auto select-none touch-manipulation">
      <svg viewBox="0 0 560 380" className="w-full h-auto scale-100 overflow-visible lg:scale-[1.2]">
        <defs>
          <linearGradient id="shell" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#4a3438" />
            <stop offset="1" stopColor="#261a1f" />
          </linearGradient>
        </defs>

        {/* Body */}
        <path
          d="M145 70 C190 66 205 92 235 94 H325 C355 92 370 66 415 70 C475 76 505 120 522 200 C545 300 535 355 495 358 C455 360 440 300 390 274 H170 C120 300 105 360 65 358 C25 355 15 300 38 200 C55 120 85 76 145 70 Z"
          fill="url(#shell)"
          stroke={GOLD}
          strokeWidth="2.5"
          style={{ filter: "drop-shadow(0 18px 20px rgba(0,0,0,0.45))" }}
        />

        {/* Recessed wells */}
        <circle cx="135" cy="155" r="66" fill="#1b1215" />
        <circle cx="425" cy="155" r="66" fill="#1b1215" />

        {/* D-pad */}
        {arrows.map((a) => (
          <g key={a.name} transform={`translate(135 155) rotate(${a.angle})`}>
            <Key name={a.name} {...bind}>
              <path
                d="M-15 -52 Q-15 -57 -10 -57 H10 Q15 -57 15 -52 V-22 L0 -7 L-15 -22 Z"
                fill={active === a.name ? GOLD : "#4d383d"}
              />
              <path d="M0 -48 L7 -37 H-7 Z" fill={active === a.name ? "#1b1215" : GOLD} />
            </Key>
          </g>
        ))}

        {/* Face buttons */}
        {faces.map((f) => (
          <g key={f.name} transform={`translate(${f.x} ${f.y})`}>
            <Key name={f.name} {...bind}>
              <circle r="21" fill={active === f.name ? f.color : "#3d2b30"} />
              <g fill="none" stroke={active === f.name ? "#1b1215" : f.color} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                {f.icon}
              </g>
            </Key>
          </g>
        ))}

        {/* Select and Start */}
        {[{ name: "select", x: 215 }, { name: "start", x: 291 }].map((b) => (
          <Key key={b.name} name={b.name} {...bind}>
            <rect x={b.x} y="134" width="54" height="16" rx="8" fill={active === b.name ? GOLD : "#1b1215"} />
            <text x={b.x + 27} y="168" textAnchor="middle" fontSize="11" fill={GOLD}>
              {b.name === "select" ? "Select" : "Start"}
            </text>
          </Key>
        ))}

        {/* Status light */}
        <circle cx="280" cy="200" r="4" fill={active ? "#ffd58a" : "#6b5136"} />

        {/* Analog sticks */}
        {[{ name: "L-stick", x: 208 }, { name: "R-stick", x: 352 }].map((s) => (
          <g key={s.name} transform={`translate(${s.x} 228)`}>
            <circle r="40" fill="#1b1215" />
            <Key name={s.name} {...bind}>
              <circle r="32" fill="#4d383d" />
              <circle r="23" fill="#2b1e22" stroke={active === s.name ? GOLD : "#6a5056"} strokeWidth="2" />
            </Key>
          </g>
        ))}
      </svg>
    </div>
  );
}