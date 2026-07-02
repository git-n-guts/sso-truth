"use client";

import { useEffect, useState } from "react";

const WORDS = ["You", "need", "to", "trust", "only", "one", "source!"];

export default function Home() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const cycle = () => {
      setVisible(false);
      setTimeout(() => {
        setIndex((i) => (i + 1) % WORDS.length);
        setVisible(true);
      }, 400);
    };

    const interval = setInterval(cycle, 900);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="flex flex-1 flex-col items-center justify-center min-h-screen select-none">
      <div className="relative h-32 flex items-center justify-center">
        <span
          className="text-6xl md:text-8xl font-bold tracking-tight text-white transition-all duration-300"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(30px)",
          }}
        >
          {WORDS[index]}
        </span>
      </div>
    </main>
  );
}
