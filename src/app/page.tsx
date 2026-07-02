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
      }, 300);
    };

    const interval = setInterval(cycle, 900);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-white select-none">
      <div className="h-28 flex items-center justify-center">
        <span
          className="text-7xl md:text-9xl font-black tracking-tighter text-black transition-all duration-300 ease-out"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0px)" : "translateY(20px)",
          }}
        >
          {WORDS[index]}
        </span>
      </div>
    </main>
  );
}
