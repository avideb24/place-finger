import React, { useEffect, useMemo, useRef, useState } from "react";

const DURATION_MS = 6000; // 0% -> 100% count time
const HOLD_AFTER_MS = 2000; // pause on 100% before the result shows
const SHOW_COUNT = 5; // how many random points to show each time

const CHECK_TEXTS = [
  "Fingerprint matched 👆",
  "Biryani compatible 🍛",
  "Fuchka partner found 🥟",
  "Ex blocked 🚫",
  "Phone password shared 🔐",
  "Naak daka tolerable 😴",
  "Jhogra level: medium 😤",
  "Rag bhangano possible 🥺",
  "Late reply forgiven 📱",
  "Remote control shared 📺",
  "Netflix taste matched 🍿",
  "Chocolate stock full 🍫",
  "Kombol sharing risky 🛌",
  "Selfie skills: pro 🤳",
  "Shopping budget: unlimited 🛍️",
  "Ammu approved 👩",
  "Shashuri ready 👵",
  "Escape route: none 🔒",
];

// pick SHOW_COUNT random points and spread them evenly between 0% and 95%
const pickRandomChecks = () => {
  const shuffled = [...CHECK_TEXTS];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled.slice(0, SHOW_COUNT).map((text, i) => ({
    text,
    at: Math.round(((i + 1) / SHOW_COUNT) * 95),
  }));
};

const Analyzing = ({ onDone }) => {
  const [percent, setPercent] = useState(0);
  const checks = useMemo(pickRandomChecks, []);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  useEffect(() => {
    const start = performance.now();
    let raf;
    const step = (now) => {
      const p = Math.min(100, Math.round(((now - start) / DURATION_MS) * 100));
      setPercent(p);
      if (p < 100) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    const done = setTimeout(() => onDoneRef.current(), DURATION_MS + HOLD_AFTER_MS);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(done);
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 px-6 pb-12">
      <p className="text-gray-500 uppercase tracking-widest text-xs">Love Compatibility</p>
      <p className="text-6xl font-extrabold text-pink-600 tabular-nums">{percent}%</p>
      <div className="w-64 h-3 bg-pink-100 rounded-full overflow-hidden">
        <div className="h-full bg-pink-600 transition-[width] duration-100" style={{ width: `${percent}%` }} />
      </div>
      <ul className="flex flex-col items-center gap-2 min-h-[10rem]">
        {checks.filter((c) => percent >= c.at).map((c) => (
          <li key={c.text} className="text-gray-700 animate-pop">
            ✅ {c.text}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Analyzing;
