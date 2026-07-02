"use client";

import { useEffect, useState } from "react";

const WORDS = ["You", "need", "to", "trust", "only", "one", "source!"];
const FULL = WORDS.join(" ");

export default function Home() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);
  const [done, setDone] = useState(false);
  const [showFull, setShowFull] = useState(false);

  useEffect(() => {
    if (done) return;

    const timeout = setTimeout(() => {
      if (index < WORDS.length - 1) {
        setVisible(false);
        setTimeout(() => {
          setIndex((i) => i + 1);
          setVisible(true);
        }, 300);
      } else {
        setDone(true);
        setVisible(false);
        setTimeout(() => setShowFull(true), 400);
      }
    }, 900);

    return () => clearTimeout(timeout);
  }, [index, done]);

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-white select-none px-8">
      <div className="h-28 flex items-center justify-center">
        {!showFull ? (
          <span
            className="text-7xl md:text-9xl font-black tracking-tighter text-zinc-400 transition-all duration-300 ease-out"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0px)" : "translateY(20px)",
            }}
          >
            {WORDS[index]}
          </span>
        ) : (
          <p
            className="text-3xl md:text-5xl font-black tracking-tight text-zinc-400 text-center transition-all duration-500 ease-out"
            style={{ opacity: showFull ? 1 : 0 }}
          >
            {FULL}
          </p>
        )}
      </div>
    </main>
  );
}
