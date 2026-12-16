import React, { useMemo, useRef, useState } from "react";
import ToolShell from "../components/ToolShell";
import Confetti from "../components/Confetti";
import FloatingHearts from "../components/FloatingHearts";
import FinalActions from "../components/FinalActions";

// One entry per box. Each box gets its own colour (hue) and message.
const BOXES = [
  { hue: 0, text: "Tap kore kholo 🎁" },
  { hue: 70, text: "Box er bhetore box 📦😏" },
  { hue: 150, text: "Ekhono baki ache 🙃" },
  { hue: 210, text: "Dhoirjo dhoro 🧘" },
  { hue: 270, text: "Almost... 🤏" },
  { hue: 320, text: "Last one, promise 🤞" },
];

const PRIZES = [
  { emoji: "🤗", title: "1 ta free hug", note: "Validity: lifetime" },
  { emoji: "📱", title: "Imaginary iPhone", note: "Shudhu kolpona korte hobe 😌" },
  { emoji: "🍛", title: "1 plate kacchi (IOU)", note: "Pore khawabo, promise 🤞" },
  { emoji: "❤️", title: "Ek bucket bhalobasha", note: "Refund policy nai" },
  { emoji: "🧻", title: "Ek roll tissue", note: "Eto kosto kore khulle, kanna pele mucho 😭" },
  { emoji: "🏆", title: "Dhoirjo Award", note: `${BOXES.length} ta box khulecho. Respect 🫡` },
];

const BG = "bg-gradient-to-b from-amber-50 via-white to-rose-50";

const Gift = () => {
  const [box, setBox] = useState(0);
  const [tapKey, setTapKey] = useState(0);
  const [bursting, setBursting] = useState(false);
  const [opened, setOpened] = useState(false);
  const [round, setRound] = useState(0);
  const busy = useRef(false);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const prize = useMemo(() => PRIZES[Math.floor(Math.random() * PRIZES.length)], [round]);

  const tap = () => {
    if (busy.current) return;
    // one tap: the box bursts open and the next one appears
    busy.current = true;
    setTapKey((k) => k + 1);
    setBursting(true);
    navigator.vibrate?.([50, 40, 80]);
    setTimeout(() => {
      setBursting(false);
      setTapKey(0);
      busy.current = false;
      if (box + 1 < BOXES.length) setBox(box + 1);
      else setOpened(true);
    }, 400);
  };

  const restart = () => {
    setBox(0);
    setTapKey(0);
    setOpened(false);
    setRound((r) => r + 1);
  };

  if (opened) {
    return (
      <ToolShell bg={BG}>
        <FloatingHearts emojis={["🎉", "✨", "🎈"]} />
        <Confetti />
        <div className="relative z-10 min-h-[100dvh] flex flex-col items-center justify-center gap-4 px-6 pb-16 text-center">
          <p className="text-gray-500">Tomar gift holo...</p>
          <div className="text-9xl animate-pop">{prize.emoji}</div>
          <h1 className="text-3xl font-black text-gray-800">{prize.title}</h1>
          <p className="text-gray-600 max-w-xs">{prize.note}</p>
          <FinalActions
            onRestart={restart}
            primary="bg-rose-500 shadow-rose-200"
            text="text-rose-600"
          />
        </div>
      </ToolShell>
    );
  }

  const current = BOXES[box];

  return (
    <ToolShell bg={BG}>
      <div className="relative z-10 min-h-[100dvh] flex flex-col items-center justify-center gap-6 px-6 pb-16 text-center select-none">
        <h1 className="text-3xl font-black text-gray-800">
          Tomar jonno ekta gift 🎁
        </h1>
        <p key={box} className="h-6 text-rose-600 font-semibold animate-pop">{current.text}</p>

        <button
          onClick={tap}
          className="glass w-56 h-56 rounded-[48px] flex items-center justify-center active:scale-95 transition-transform"
          style={{ touchAction: "manipulation" }}
          aria-label="Open the gift"
        >
          <span
            key={`${box}-${tapKey}`}
            className={`relative z-10 text-[120px] leading-none ${
              bursting ? "animate-burst" : "animate-bob"
            }`}
            style={{ filter: `hue-rotate(${current.hue}deg)` }}
          >
            🎁
          </span>
        </button>

        <p className="text-xs text-gray-400">
          Box {box + 1} / {box === BOXES.length - 1 ? box + 1 : "??"}
        </p>
      </div>
    </ToolShell>
  );
};

export default Gift;
