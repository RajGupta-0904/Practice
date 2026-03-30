import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

function mulberry32(seed: number) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function SparkBurst({
  triggerKey,
  color,
}: {
  triggerKey: number;
  color?: "ice" | "white" | "mixed";
}) {
  const sparks = useMemo(() => {
    const rand = mulberry32(12345 + triggerKey * 77);
    const particleCount = 22;

    const pickColor = () => {
      if (color === "white") return "rgba(255,255,255,0.92)";
      if (color === "ice") return "rgba(190,230,255,0.95)";

      return rand() > 0.5 ? "rgba(190,230,255,0.95)" : "rgba(255,255,255,0.9)";
    };

    return Array.from({ length: particleCount }).map((_, i) => {
      const angle = rand() * Math.PI * 2;
      const distance = 85 + rand() * 135;

      const dx = Math.cos(angle) * distance;
      const dy = Math.sin(angle) * distance * (0.55 + rand() * 0.7);

      const w = 1.2 + rand() * 3.0;
      const h = 1.0 + rand() * 2.4;

      return {
        i,
        dx,
        dy,
        w,
        h,
        delay: rand() * 0.07,
        duration: 0.26 + rand() * 0.18,
        opacity: 0.45 + rand() * 0.55,
        rotate: rand() * 40 - 20,
        scale: 0.55 + rand() * 0.7,
        rgba: pickColor(),
      };
    });
  }, [triggerKey, color]);

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 10 }}>
      {sparks.map((s) => (
        <motion.span
          key={s.i}
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)",
            width: s.w,
            height: s.h,
            backgroundColor: s.rgba,
            borderRadius: 999,
            boxShadow: `0 0 14px ${s.rgba}`,
            mixBlendMode: "screen",
          }}
          initial={{ x: 0, y: 0, opacity: 0, scale: 0.25, rotate: 0 }}
          animate={{ x: s.dx, y: s.dy, opacity: s.opacity, scale: s.scale, rotate: s.rotate }}
          exit={{ opacity: 0, scale: s.scale * 0.9 }}
          transition={{
            duration: s.duration,
            delay: s.delay,
            ease: [0.22, 1, 0.36, 1],
          }}
        />
      ))}
    </div>
  );
}

export default function IntroAnimation({ onFinish }: { onFinish: () => void }) {
  const greetings = useMemo(
    () => [
      "Hello",
      "नमस्ते",
      "Hola",
      "Bonjour",
      "Ciao",
      "Olá",
      "Здравствуйте",
      "Merhaba",
      "Γειά",
      "Hej",
      "Hallo",
      "Salam",
    ],
    []
  );

  const [index, setIndex] = React.useState(0);
  const [visible, setVisible] = React.useState(true);
  const [pointer, setPointer] = useState({ x: 0.5, y: 0.5 });

  useEffect(() => {
    // Small interactive cursor glow
    const onMove = (e: MouseEvent) => {
      const x = e.clientX / window.innerWidth;
      const y = e.clientY / window.innerHeight;
      setPointer({ x: Math.min(1, Math.max(0, x)), y: Math.min(1, Math.max(0, y)) });
    };

    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useEffect(() => {
    if (index < greetings.length - 1) {
      const id = setInterval(() => setIndex((i) => i + 1), 180);
      return () => clearInterval(id);
    }

    const t = setTimeout(() => setVisible(false), 200);
    return () => clearTimeout(t);
  }, [index, greetings.length]);

  return (
    <AnimatePresence onExitComplete={onFinish}>
      {visible && (
        <motion.div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
            textAlign: "center",
            color: "var(--text-primary)",
            background: "linear-gradient(to bottom, var(--bg-0), var(--bg-1) 55%, var(--bg-2))",
          }}
          className="text-center"
          initial={{ y: 0 }}
          exit={{
            y: "-100%",
            transition: { duration: 1.05, ease: [0.22, 1, 0.36, 1] },
          }}
        >
          <motion.div
            style={{
              position: "absolute",
              inset: 0,
              zIndex: 0,
              background: `radial-gradient(650px circle at ${pointer.x * 100}% ${
                pointer.y * 100
              }%, rgba(120,170,255,0.32), rgba(40,76,140,0.08) 45%, rgba(0,0,0,0) 70%)`,
            }}
            animate={{ opacity: [0.75, 1, 0.85] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          />

          <div style={{ position: "relative", zIndex: 20 }}>
            <AnimatePresence initial={false}>
              <motion.div
                key={index}
                style={{
                  transform: `translate(${(pointer.x - 0.5) * 18}px, ${(pointer.y - 0.5) * 14}px)`,
                }}
              >
                <SparkBurst key={`spark-${index}`} triggerKey={index} color="mixed" />
              </motion.div>
            </AnimatePresence>

            <motion.h1
              key={index}
              style={{
                textShadow: `
                  0 0 10px rgba(255,255,255,0.85),
                  0 0 22px rgba(160,210,255,0.65),
                  0 0 42px rgba(120,180,255,0.35)
                `,
                fontSize: "clamp(44px, 6vw, 92px)",
                fontWeight: 800,
                lineHeight: 1.05,
              }}
              initial={{ opacity: 0, y: 16, scale: 0.985, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -12, scale: 1.01, filter: "blur(8px)" }}
              transition={{ duration: 0.12 }}
            >
              {greetings[index]}
            </motion.h1>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

