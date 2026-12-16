import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import ToolShell from "../components/ToolShell";
import Confetti from "../components/Confetti";
import FloatingHearts from "../components/FloatingHearts";
import FinalActions from "../components/FinalActions";
import music from "../assets/music.mp3";

// Label of the No button after each escape attempt
const NO_LABELS = [
  "No 🙅",
  "Sure? 🤔",
  "Bhul button chepecho 😏",
  "Abar bhebe dekho 🥺",
  "Ammu rag korbe 😤",
  "No button broken 🔧",
  "Please? 🥹",
  "Ar parbo na 😭",
  "Thik ache, palalam 🏃",
];
const MAX_NO = NO_LABELS.length; // after this the No button gives up
const FACES = ["🥰", "🥺", "😢", "😭", "😤"];

const Propose = () => {

  const [noCount, setNoCount] = useState(0);
  const [noPos, setNoPos] = useState(null); // null = sitting next to Yes
  const areaRef = useRef(null);
  const yesRef = useRef(null);
  const noRef = useRef(null);
  const [accepted, setAccepted] = useState(false);
  const audioRef = useRef(null);
  // On phones, the tap that moves the No button can land as a click on the Yes
  // button that is now under the finger. Ignore clicks right after a dodge.
  const lastDodgeRef = useRef(0);

  useEffect(() => () => audioRef.current?.pause(), []);

  // the No label changes width after each dodge; pull it back inside the area if needed
  useLayoutEffect(() => {
    if (!noPos || !noRef.current || !areaRef.current) return;
    const maxX = Math.max(0, areaRef.current.offsetWidth - noRef.current.offsetWidth);
    const maxY = Math.max(0, areaRef.current.offsetHeight - noRef.current.offsetHeight);
    if (noPos.x > maxX || noPos.y > maxY) {
      setNoPos({ x: Math.min(noPos.x, maxX), y: Math.min(noPos.y, maxY) });
    }
  }, [noPos, noCount]);

  const dodge = () => {
    if (noCount >= MAX_NO) return;
    lastDodgeRef.current = performance.now();
    // jump to a random spot inside the button area that doesn't cover Yes
    const area = areaRef.current.getBoundingClientRect();
    const no = noRef.current.getBoundingClientRect();
    const yes = yesRef.current.getBoundingClientRect();
    const gap = 28; // Yes keeps growing, leave it some room
    let x = 0;
    let y = 0;
    for (let i = 0; i < 25; i++) {
      x = Math.random() * Math.max(0, area.width - no.width);
      y = Math.random() * Math.max(0, area.height - no.height);
      const left = area.left + x;
      const top = area.top + y;
      const overlaps =
        left < yes.right + gap &&
        left + no.width > yes.left - gap &&
        top < yes.bottom + gap &&
        top + no.height > yes.top - gap;
      if (!overlaps) break;
    }
    setNoPos({ x, y });
    setNoCount((c) => c + 1);
    navigator.vibrate?.(40);
  };

  const sayYes = () => {
    if (performance.now() - lastDodgeRef.current < 500) return;
    audioRef.current = new Audio(music);
    audioRef.current.loop = true;
    audioRef.current.play().catch(() => {});
    navigator.vibrate?.([80, 60, 80, 60, 200]);
    setAccepted(true);
  };

  const restart = () => {
    audioRef.current?.pause();
    setNoCount(0);
    setNoPos(null);
    setAccepted(false);
  };

  const noGone = noCount >= MAX_NO;
  const face = FACES[Math.min(FACES.length - 1, Math.floor(noCount / 2))];

  if (accepted) {
    return (
      <ToolShell>
        <FloatingHearts />
        <Confetti />
        <div className="relative z-10 min-h-[100dvh] flex flex-col items-center justify-center gap-4 px-6 pb-16 text-center">
          <div className="text-8xl animate-pop">💍</div>
          <h1 className="text-4xl font-black text-pink-600 animate-pop">Yayyy! 🎉</h1>
          <p className="text-xl font-semibold text-gray-800">Ami jantam tumi Yes bolbe 😁</p>
          {noCount > 0 && (
            <p className="text-sm text-gray-500 max-w-xs">
              No bolte {noCount} bar try korecho. Sob record kora ache 📝
            </p>
          )}
          <FinalActions onRestart={restart} />
          <Link to="/fingerprint" className="text-sm text-pink-600 font-semibold underline underline-offset-4 mt-1">
            Ebar fingerprint diye confirm koro 👆
          </Link>
        </div>
      </ToolShell>
    );
  }

  return (
    <ToolShell>
      <FloatingHearts count={8} />
      <div className="relative z-10 min-h-[100dvh] flex flex-col items-center justify-center gap-5 px-6 pb-16 text-center select-none">
        <div key={face} className="text-8xl animate-pop">{face}</div>
        <h1 className="text-3xl font-black text-gray-800">Will you marry me? 💍</h1>
        <p className="h-6 text-sm text-pink-600 font-medium">
          {noGone ? "No button palay geche. Ekhon shudhu Yes 😌" : noCount > 0 ? "Hehe, eto shohoje na 😏" : ""}
        </p>

        <div ref={areaRef} className="relative w-full max-w-md h-72 flex items-center justify-center gap-4">
          <button
            ref={yesRef}
            onClick={sayYes}
            className="whitespace-nowrap rounded-2xl bg-pink-600 text-white font-bold shadow-lg shadow-pink-300 active:scale-95 transition-all duration-300 z-10"
            style={{
              fontSize: Math.min(16 + noCount * 2.5, 34),
              padding: `${Math.min(12 + noCount * 2, 28)}px ${Math.min(28 + noCount * 4, 60)}px`,
            }}
          >
            Yes 💖
          </button>

          {!noGone && (
            <button
              onPointerEnter={(e) => e.pointerType === "mouse" && dodge()}
              onPointerDown={(e) => {
                e.preventDefault();
                dodge();
              }}
              ref={noRef}
              className={`glass px-5 py-3 rounded-2xl text-gray-700 font-semibold whitespace-nowrap transition-all duration-200 z-20`}
              style={{
                // inline so it wins over .glass { position: relative }
                ...(noPos && { position: "absolute", left: noPos.x, top: noPos.y }),
                transform: `scale(${Math.max(0.6, 1 - noCount * 0.05)})`,
              }}
            >
              <span className="relative z-10">{NO_LABELS[noCount]}</span>
            </button>
          )}
        </div>
      </div>
    </ToolShell>
  );
};

export default Propose;
