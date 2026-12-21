"use client";

import { useEffect, useState } from "react";

// Zeigt das Motto Buchstabe für Buchstabe an – mit blinkendem Cursor am Ende.
export default function TypewriterQuote({
  text,
  speed = 70,
}: {
  text: string;
  speed?: number;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    // Wer im System „Bewegung reduzieren“ eingestellt hat, sieht den Text sofort.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(text.length);
      return;
    }

    setCount(0);
    const timer = setInterval(() => {
      setCount((current) => {
        if (current >= text.length) {
          clearInterval(timer);
          return current;
        }
        return current + 1;
      });
    }, speed);

    return () => clearInterval(timer);
  }, [text, speed]);

  const fertig = count >= text.length;

  return (
    <div className="text-center max-w-4xl">
      <div className="accent-bar mx-auto mb-8" />
      <p
        className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight shimmer-text"
        aria-label={`„${text}“`}
      >
        &bdquo;{text.slice(0, count)}
        {fertig ? "\u201C" : ""}
        <span className="typing-cursor" aria-hidden="true">
          |
        </span>
      </p>
      <div className="accent-bar mx-auto mt-8" />
    </div>
  );
}
