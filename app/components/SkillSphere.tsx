"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

const skillIcons = [
  "react", "nextjs", "node", "typescript", "javascript", "tailwind",
  "html", "git", "css", "laravel", "PHP", "npm", "bootstrap", "vuejs",
  "xampp", "postgresql", "mysql", "postman", "figma", "shadcnui", "motion-one",
];

declare global {
  interface Window {
    TagCanvas?: {
      Start: (canvasId: string, tagId: string, options: Record<string, unknown>) => void;
    };
  }
}

export default function SkillSphere() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "/js/tagcanvas.js";
    script.async = true;
  
    script.onload = () => {
      if (typeof window !== "undefined") {
        if (window.TagCanvas && canvasRef.current) {
          try {
            window.TagCanvas.Start("skillSphere", "skillTags", {
              textColour: null,
              outlineColour: "transparent",
              reverse: true,
              depth: 0.9,
              maxSpeed: 0.05,
              wheelZoom: false,
              imageMode: "both",
              clickToFront: false,
            });
          } catch (e) {
            console.log("TagCanvas error:", e);
          }
        }
      }
    };
  
    document.body.appendChild(script);
  
    return () => {
      document.body.removeChild(script);
    };
  }, []);
  
  return (
    <div className="flex justify-center items-center w-full h-[350px] relative">

      {/* Canvas */}
      <canvas
        ref={canvasRef}
        width={500}
        height={500}
        id="skillSphere"
        className="absolute left-1/2 top-1/2 h-auto w-full max-w-[500px] -translate-x-1/2 -translate-y-1/2"
      />

      {/* Tags */}
      <div id="skillTags" className="hidden">
        <ul>
          {skillIcons.map((icon) => (
            <li key={icon}>
              <a href="#">
                <Image
                  src={`/skill_icons/${icon}.svg`}
                  alt=""
                  width={40}
                  height={40}
                  loading="eager"
                  unoptimized
                />
              </a>
            </li>
          ))}
        </ul>
      </div>

    </div>
  );
}
