"use client";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

const GOLD = "#c49e61";
const GREEN = "#7fd6a0";

// Each line appears once the animation reaches its step ("at")
const pcs = [
  {
    name: "Main PC (192.168.1.1)", x: 145, y: 5,
    lines: [
      { at: 0, text: "$ ping -c 1 192.168.1.2", color: GOLD },
      { at: 3, text: "Reply from 192.168.1.2: 1 ms", color: GREEN },
      { at: 3, text: "$ ping -c 1 192.168.1.3", color: GOLD },
      { at: 6, text: "Reply from 192.168.1.3: 1 ms", color: GREEN },
      { at: 7, text: "2 of 2 PCs online", color: GOLD },
    ],
  },
  {
    name: "PC 1 (192.168.1.2)", x: 5, y: 250,
    lines: [
      { at: 0, text: "$ listening...", color: GOLD },
      { at: 2, text: "Request from 192.168.1.1", color: GREEN },
      { at: 2, text: "Sending reply", color: GREEN },
    ],
  },
  {
    name: "PC 2 (192.168.1.3)", x: 285, y: 250,
    lines: [
      { at: 0, text: "$ listening...", color: GOLD },
      { at: 5, text: "Request from 192.168.1.1", color: GREEN },
      { at: 5, text: "Sending reply", color: GREEN },
    ],
  },
];

const main = { x: 280, y: 171 };
const left = { x: 140, y: 250 };
const right = { x: 420, y: 250 };

// Which way the packet travels during a given step
const trips: Record<number, [typeof main, typeof main]> = {
  1: [main, left],
  2: [left, main],
  4: [main, right],
  5: [right, main],
};

const LAST = 7;

export default function NetworkPCIcon() {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const now = reduce ? LAST : step;
  const trip = reduce ? undefined : trips[step];

  useEffect(() => {
    if (reduce) return;
    const timer = setTimeout(
      () => setStep(step === LAST ? 0 : step + 1),
      step === LAST ? 3000 : 1100
    );
    return () => clearTimeout(timer);
  }, [step, reduce]);

  return (
    <div className="w-full max-w-[600px] mx-auto">
      <svg viewBox="0 0 560 420" className="h-auto w-full scale-100 overflow-visible lg:scale-[1.2]" role="img" aria-label="A main PC pinging two connected PCs">
        {[left, right].map((pc) => (
          <line key={pc.x} x1={main.x} y1={main.y} x2={pc.x} y2={pc.y} stroke={GOLD} strokeOpacity="0.5" strokeWidth="3" />
        ))}

        {pcs.map((pc) => (
          <g key={pc.name} transform={`translate(${pc.x} ${pc.y})`}>
            <rect width="270" height="145" rx="12" fill="#352429" stroke={GOLD} strokeWidth="2" />
            <rect x="8" y="8" width="254" height="129" rx="6" fill="#120c0e" />
            <text x="135" y="25" textAnchor="middle" fontSize="11" fill="#b9a9ac">{pc.name}</text>
            {pc.lines.filter((l) => now >= l.at).map((l, i) => (
              <text key={l.text} x="18" y={47 + i * 19} fontSize="12" fontFamily="monospace" fill={l.color}>
                {l.text}
              </text>
            ))}
            <path d="M120 145 h30 v14 h25 v7 h-80 v-7 h25 Z" fill="#352429" />
          </g>
        ))}

        {trip && (
          <motion.path
            key={step}
            d="M-9 -6 h18 v12 h-18 Z"
            fill={GREEN}
            initial={{ x: trip[0].x, y: trip[0].y }}
            animate={{ x: trip[1].x, y: trip[1].y }}
            transition={{ duration: 1, ease: "easeInOut" }}
          />
        )}
      </svg>
    </div>
  );
}