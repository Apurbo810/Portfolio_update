"use client";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const messages: Record<string, string> = {
  home: "Hi, I'm Bean! I'll show you around. Apurbo builds modern web apps and digital solutions.",
  skills: "Explore the skills section for web development, game development and networking.",
  projects: "These are the projects. Open one to see what was built and what was learned.",
  education: "Here's Apurbo's education journey and the schools that shaped it.",
  contact: "Want to get in touch? Find Apurbo's phone number and email here.",
};

// Three wisps that rise at different speeds so they never move in step
const wisps = [
  { x: 30, delay: 0, duration: 2.6 },
  { x: 45, delay: 0.9, duration: 3.1 },
  { x: 60, delay: 1.7, duration: 2.8 },
];

function Typed({ text, onTalk }: { text: string; onTalk: (talking: boolean) => void }) {
  const reduce = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    // A short "thinking" pause, then type one letter at a time
    let timer: ReturnType<typeof setTimeout>;
    const type = (n: number) => {
      setCount(n);
      onTalk(n < text.length);
      if (n < text.length) timer = setTimeout(() => type(n + 1), 45);
    };
    timer = setTimeout(() => type(reduce ? text.length : 1), reduce ? 0 : 600);
    return () => {
      clearTimeout(timer);
      onTalk(false);
    };
  }, [text, reduce, onTalk]);

  return (
    <>
      <span aria-hidden>{count === 0 ? "● ● ●" : text.slice(0, count)}</span>
      <span className="sr-only">{text}</span>
    </>
  );
}

export default function CoffeeGuide() {
  const [section, setSection] = useState("home");
  const [hiddenSection, setHiddenSection] = useState<string | null>(null);
  const [talking, setTalking] = useState(false);
  const [positions, setPositions] = useState({
    startX: 0,
    startY: 0,
    endX: 0,
    endY: 0,
  });
  const guideRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const open = hiddenSection !== section;
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 80, damping: 20 });
  const x = useTransform(smooth, [0, 0.18], [positions.startX, positions.endX]);
  const y = useTransform(smooth, [0, 0.18], [positions.startY, positions.endY]);

  useEffect(() => {
    const updatePositions = () => {
      const guide = guideRef.current;
      const title = document.getElementById("hero-title");
      if (!guide || !title) return;

      const titleBounds = title.getBoundingClientRect();
      const centeredLeft = window.innerWidth / 2 - guide.offsetWidth / 2;
      const centeredTop = window.innerHeight / 2 - guide.offsetHeight / 2;
      const endLeft = window.innerWidth - guide.offsetWidth - 16;
      const endTop = window.innerHeight - guide.offsetHeight - 16;
      const isSmallScreen = window.innerWidth < 768;
      const startLeft = isSmallScreen
        ? endLeft
        : titleBounds.left + titleBounds.width / 2 - guide.offsetWidth / 2;
      const startTop = isSmallScreen
        ? endTop
        : Math.max(72, titleBounds.top - guide.offsetHeight - 12);

      setPositions({
        startX: startLeft - centeredLeft,
        startY: startTop - centeredTop,
        endX: endLeft - centeredLeft,
        endY: endTop - centeredTop,
      });
    };

    updatePositions();
    const observer = new ResizeObserver(updatePositions);
    if (guideRef.current) observer.observe(guideRef.current);
    const title = document.getElementById("hero-title");
    if (title) observer.observe(title);
    window.addEventListener("resize", updatePositions);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updatePositions);
    };
  }, []);

  useEffect(() => {
    // The section crossing the middle of the screen is the active one
    const update = () => {
      const middle = window.innerHeight / 2;
      for (const id of Object.keys(messages)) {
        const box = document.getElementById(id)?.getBoundingClientRect();
        if (box && box.top <= middle && box.bottom > middle) setSection(id);
      }
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    const timer = setTimeout(
      () => setHiddenSection(section),
      messages[section].length * 45 + 2800
    );
    return () => clearTimeout(timer);
  }, [section]);

  return (
    <motion.div
      ref={guideRef}
      style={{
        x: reduce ? positions.endX : x,
        y: reduce ? positions.endY : y,
      }}
      className="fixed left-1/2 top-1/2 z-[900] flex -translate-x-1/2 -translate-y-1/2 flex-col items-end gap-2 sm:flex-row sm:items-center"
    >
      {open && (
        <div className="w-52 sm:w-64 rounded-2xl rounded-br-sm border border-[#c49e61] bg-[#2b1e22] p-3 text-sm text-[#e9d3a9] shadow-xl">
          <Typed key={section} text={messages[section]} onTalk={setTalking} />
        </div>
      )}

      <motion.button
        type="button"
        onClick={() => setHiddenSection(open ? section : null)}
        aria-label={open ? "Hide guide message" : "Show guide message"}
        animate={reduce ? {} : { y: [0, -6, 0] }}
        transition={{ duration: 2.4, repeat: Infinity }}
        className="shrink-0"
      >
        <svg viewBox="0 0 100 110" className="w-16 sm:w-24 overflow-visible">
          {/* steam */}
          {wisps.map((w) => (
            <motion.path
              key={w.x}
              d={`M${w.x} 28 c-9 -7 9 -13 0 -22`}
              fill="none"
              stroke="#e9d3a9"
              strokeWidth="4"
              strokeLinecap="round"
              initial={{ opacity: 0.5 }}
              animate={
                reduce
                  ? { opacity: 0.5 }
                  : { opacity: [0, 0.8, 0], y: [6, -18], x: [0, 4, -4, 2], pathLength: [0.2, 1, 0.5] }
              }
              transition={{ duration: w.duration, delay: w.delay, repeat: Infinity, ease: "easeInOut" }}
            />
          ))}
          {/* handle and cup */}
          <path d="M72 52 h8 a14 14 0 0 1 0 28 h-12" fill="none" stroke="#c49e61" strokeWidth="7" />
          <path d="M14 36 H76 V72 Q76 98 45 98 Q14 98 14 72 Z" fill="#c49e61" />
          <ellipse cx="45" cy="36" rx="31" ry="7" fill="#4a2c20" stroke="#c49e61" strokeWidth="4" />
          {/* face */}
          <circle cx="33" cy="62" r="5" fill="#20161d" />
          <circle cx="57" cy="62" r="5" fill="#20161d" />
          {talking && !reduce ? (
            <motion.ellipse
              cx="45"
              cy="79"
              fill="#20161d"
              initial={{ rx: 8, ry: 2 }}
              animate={{ rx: [8, 6, 9, 7, 8], ry: [2, 8, 3, 6, 2] }}
              transition={{ duration: 0.55, repeat: Infinity }}
            />
          ) : (
            <path d="M35 76 Q45 86 55 76" fill="none" stroke="#20161d" strokeWidth="4" strokeLinecap="round" />
          )}
        </svg>
      </motion.button>
    </motion.div>
  );
}