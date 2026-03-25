"use client";

import { useEffect, useRef, useState } from "react";

interface LevelUpScreenProps {
  onContinue: () => void;
}

export default function LevelUpScreen({ onContinue }: LevelUpScreenProps) {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    // Trigger entrance animations after mount
    const timer = setTimeout(() => setAnimate(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative flex flex-col items-center w-full h-full overflow-hidden">
      {/* Background — teal gradient with starburst */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#9DD5D0] via-[#B5DDD6] to-[#D4E8E0]" />

      {/* Starburst rays */}
      <div className="absolute inset-0 flex items-center justify-center">
        <Starburst animate={animate} />
      </div>

      {/* Confetti particles */}
      <Confetti animate={animate} />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center w-full h-full px-6 pt-16 pb-8">
        {/* Avatar with level badge */}
        <div
          className={`transition-all duration-700 ease-out ${
            animate ? "opacity-100 translate-y-0 scale-100" : "opacity-0 -translate-y-8 scale-90"
          }`}
        >
          <div className="relative">
            {/* Avatar ring */}
            <div className="w-[143px] h-[143px] rounded-full bg-white/40 p-[4px]">
              <div className="w-full h-full rounded-full bg-white/60 p-[3px]">
                <div className="w-full h-full rounded-full overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/avatar.png.png"
                    alt="Player avatar"
                    className="w-[160%] h-[160%] object-cover object-[center_10%] relative left-1/2 -translate-x-1/2 -mt-[8%]"
                  />
                </div>
              </div>
            </div>

            {/* Level badge */}
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2">
              <div className="relative">
                {/* XP star background */}
                <div className="w-[52px] h-[52px] flex items-center justify-center">
                  <svg viewBox="0 0 52 52" className="w-full h-full drop-shadow-md">
                    <polygon
                      points="26,2 32,18 50,18 36,28 40,46 26,36 12,46 16,28 2,18 20,18"
                      fill="#84C9C9"
                    />
                    <polygon
                      points="26,6 31,19 47,19 34,28 38,43 26,34 14,43 18,28 5,19 21,19"
                      fill="#9DD8D8"
                    />
                  </svg>
                  <span className="absolute inset-0 flex items-center justify-center text-white font-bold text-[18px] drop-shadow-sm">
                    4
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* "Level Up" title */}
        <h1
          className={`mt-5 text-[52px] font-bold text-white leading-none tracking-tight transition-all duration-700 delay-200 ease-out ${
            animate ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-6 scale-95"
          }`}
          style={{
            textShadow: "0px 4px 0px #EB7F6B, 0px 4px 12px rgba(72, 55, 55, 0.2)",
          }}
        >
          Level Up
        </h1>

        {/* "Unlocked:" subtitle */}
        <p
          className={`mt-3 text-[24px] font-bold text-white transition-all duration-700 delay-400 ease-out ${
            animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
          style={{
            textShadow: "0px 2px 8px rgba(72, 55, 55, 0.3)",
          }}
        >
          Unlocked:
        </p>

        {/* Unlock card — Design Studios */}
        <div
          className={`mt-5 transition-all duration-700 delay-500 ease-out ${
            animate ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-8 scale-90"
          }`}
        >
          <button onClick={onContinue} className="relative w-[140px] rounded-[20px] overflow-hidden bg-white shadow-lg active:scale-95 transition-transform cursor-pointer">
            {/* Preview images — interior design rooms */}
            <div className="relative w-full h-[120px] overflow-hidden">
              <div className="absolute inset-0 grid grid-cols-2 gap-[2px] p-[2px]">
                {/* eslint-disable @next/next/no-img-element */}
                <img src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=200&h=200&fit=crop" alt="" className="w-full h-full object-cover rounded-tl-[18px]" />
                <img src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=200&h=200&fit=crop" alt="" className="w-full h-full object-cover rounded-tr-[18px]" />
                <img src="https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=200&h=200&fit=crop" alt="" className="w-full h-full object-cover" />
                <img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=200&h=200&fit=crop" alt="" className="w-full h-full object-cover" />
                {/* eslint-enable @next/next/no-img-element */}
              </div>
            </div>
            {/* Label */}
            <div className="px-3 py-3 text-center">
              <p className="text-[13px] font-bold text-venue-brown leading-tight">
                Design Studios
              </p>
            </div>
          </button>
        </div>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Continue button */}
        <button
          onClick={onContinue}
          className={`w-full max-w-[280px] h-[52px] rounded-full text-white font-bold text-[16px] transition-all duration-700 delay-700 ease-out active:scale-95 ${
            animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
          style={{
            backgroundImage:
              "linear-gradient(171deg, #FFC226 20%, #F59E4D 99%)",
            boxShadow:
              "0px 3px 4px rgba(242, 160, 59, 0.3), 0px 3px 4px rgba(101, 77, 78, 0.1), inset 0px -4px 0px rgba(225, 127, 54, 0.3)",
          }}
        >
          Continue
        </button>
      </div>
    </div>
  );
}

/* ——— Starburst background rays ——— */
function Starburst({ animate }: { animate: boolean }) {
  const rays = 16;
  return (
    <div
      className={`w-[800px] h-[800px] transition-all duration-1000 ease-out ${
        animate ? "opacity-30 scale-100 rotate-[15deg]" : "opacity-0 scale-50 rotate-0"
      }`}
    >
      <svg viewBox="0 0 800 800" className="w-full h-full">
        {Array.from({ length: rays }).map((_, i) => {
          const angle = (i * 360) / rays;
          const radian = (angle * Math.PI) / 180;
          const x = 400 + Math.cos(radian) * 500;
          const y = 400 + Math.sin(radian) * 500;
          const nextAngle = ((i + 0.5) * 360) / rays;
          const nextRadian = (nextAngle * Math.PI) / 180;
          const nx = 400 + Math.cos(nextRadian) * 500;
          const ny = 400 + Math.sin(nextRadian) * 500;
          return (
            <polygon
              key={i}
              points={`400,400 ${x},${y} ${nx},${ny}`}
              fill="white"
              opacity={i % 2 === 0 ? 0.4 : 0.2}
            />
          );
        })}
      </svg>
    </div>
  );
}

/* ——— Confetti explosion ——— */
interface Particle {
  id: number;
  x: number;
  y: number;
  color: string;
  size: number;
  shape: "circle" | "square" | "diamond" | "rect";
  velocityX: number;
  velocityY: number;
  rotation: number;
  rotationSpeed: number;
  opacity: number;
  delay: number;
}

function Confetti({ animate }: { animate: boolean }) {
  const [particles, setParticles] = useState<Particle[]>([]);
  const frameRef = useRef<number>(0);
  const startTimeRef = useRef<number>(0);

  useEffect(() => {
    if (!animate) return;

    const colors = ["#FFC236", "#EF9180", "#84C9C9", "#72DA8E", "#3B6FD4", "#F59E4D", "#EF9180"];
    const shapes: Particle["shape"][] = ["circle", "square", "diamond", "rect"];

    // Create burst of particles from center
    const burst: Particle[] = Array.from({ length: 50 }, (_, i) => {
      const angle = (Math.random() * Math.PI * 2);
      const speed = 2 + Math.random() * 6;
      return {
        id: i,
        x: 50, // start at center-x %
        y: 35, // start near avatar area %
        color: colors[Math.floor(Math.random() * colors.length)],
        size: 4 + Math.random() * 8,
        shape: shapes[Math.floor(Math.random() * shapes.length)],
        velocityX: Math.cos(angle) * speed,
        velocityY: Math.sin(angle) * speed - 2, // bias upward
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 12,
        opacity: 1,
        delay: Math.random() * 200,
      };
    });

    setParticles(burst);
    startTimeRef.current = performance.now();

    const gravity = 0.04;
    const friction = 0.99;
    const duration = 7000;

    function tick() {
      const elapsed = performance.now() - startTimeRef.current;
      if (elapsed > duration) {
        setParticles([]);
        return;
      }

      setParticles((prev) =>
        prev.map((p) => {
          if (elapsed < p.delay) return p;
          return {
            ...p,
            x: p.x + p.velocityX * 0.3,
            y: p.y + p.velocityY * 0.3,
            velocityX: p.velocityX * friction,
            velocityY: p.velocityY * friction + gravity,
            rotation: p.rotation + p.rotationSpeed,
            opacity: Math.max(0, 1 - elapsed / duration),
          };
        })
      );

      frameRef.current = requestAnimationFrame(tick);
    }

    frameRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameRef.current);
  }, [animate]);

  return (
    <div className="absolute inset-0 z-[5] pointer-events-none overflow-hidden">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            opacity: p.opacity,
            transform: `rotate(${p.rotation}deg)`,
            transition: "none",
          }}
        >
          {p.shape === "circle" && (
            <div
              className="rounded-full"
              style={{ width: p.size, height: p.size, background: p.color }}
            />
          )}
          {p.shape === "square" && (
            <div
              style={{ width: p.size, height: p.size, background: p.color }}
            />
          )}
          {p.shape === "diamond" && (
            <div
              style={{
                width: p.size,
                height: p.size,
                background: p.color,
                transform: "rotate(45deg)",
              }}
            />
          )}
          {p.shape === "rect" && (
            <div
              className="rounded-[1px]"
              style={{
                width: p.size * 0.4,
                height: p.size * 1.2,
                background: p.color,
              }}
            />
          )}
        </div>
      ))}
    </div>
  );
}
