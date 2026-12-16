import React, { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { IoFingerPrintSharp } from "react-icons/io5";
import Analyzing from "../components/Analyzing";
import Result from "../components/Result";

const HOLD_MS = 3000; // how long the finger must stay down
const DRAIN_MS = 1500; // how fast progress falls back after release

const SCAN_STEPS = [
  "Scanning fingerprint... 🔍",
  "Checking love history... 🕵️",
  "Ex-er number delete kora ache? 📱",
  "Matching soulmate DNA... 🧬",
];

const TAUNTS = [
  "Bhoy peye gele? 😏 Abar dhoro!",
  "Commitment issue detected 🚩",
  "Eto taratari chhere dile hobe? 😤",
  "Palabe kothay? Finger ta dhore rakho 🏃",
  "Ma ke bole dibo kintu 😒",
  "Scan incomplete. Bhalobasha o incomplete? 💔",
];

const vibrate = (pattern) => navigator.vibrate?.(pattern);

const Fingerprint = () => {
  const [params] = useSearchParams();
  const nameA = params.get("a") || "";
  const nameB = params.get("b") || "";

  const [stage, setStage] = useState("idle"); // idle | analyzing | done
  const [progress, setProgress] = useState(0);
  const [isPressed, setIsPressed] = useState(false);
  const [taunt, setTaunt] = useState("");

  const pressedRef = useRef(false);
  const progressRef = useRef(0);
  const rafRef = useRef(null);
  const lastTimeRef = useRef(0);

  const tick = (time) => {
    const dt = time - lastTimeRef.current;
    lastTimeRef.current = time;

    let p = progressRef.current;
    p += pressedRef.current ? dt / HOLD_MS : -dt / DRAIN_MS;
    p = Math.min(1, Math.max(0, p));
    progressRef.current = p;
    setProgress(p);

    if (p >= 1) {
      rafRef.current = null;
      pressedRef.current = false;
      setIsPressed(false);
      vibrate([80, 60, 80, 60, 200]);
      setStage("analyzing");
      return;
    }
    if (!pressedRef.current && p <= 0) {
      rafRef.current = null;
      return;
    }
    rafRef.current = requestAnimationFrame(tick);
  };

  const startLoop = () => {
    if (rafRef.current) return;
    lastTimeRef.current = performance.now();
    rafRef.current = requestAnimationFrame(tick);
  };

  useEffect(() => () => cancelAnimationFrame(rafRef.current), []);

  const handlePressStart = (e) => {
    e.preventDefault();
    if (stage !== "idle") return;
    pressedRef.current = true;
    setIsPressed(true);
    setTaunt("");
    // heartbeat buzz while holding (on phones that support it)
    vibrate([40, 120, 40, 500, 40, 120, 40, 500, 40, 120, 40, 500]);
    startLoop();
  };

  const handlePressEnd = () => {
    if (!pressedRef.current) return;
    pressedRef.current = false;
    setIsPressed(false);
    vibrate(0);
    if (progressRef.current < 1 && progressRef.current > 0.05) {
      setTaunt(TAUNTS[Math.floor(Math.random() * TAUNTS.length)]);
      vibrate(150);
    }
    startLoop();
  };

  const restart = () => {
    progressRef.current = 0;
    setProgress(0);
    setTaunt("");
    setStage("idle");
  };

  if (stage === "analyzing") {
    return <Analyzing onDone={() => setStage("done")} />;
  }
  if (stage === "done") {
    return <Result nameA={nameA} nameB={nameB} onRestart={restart} />;
  }

  const step = SCAN_STEPS[Math.min(SCAN_STEPS.length - 1, Math.floor(progress * SCAN_STEPS.length))];
  const radius = 90;
  const circumference = 2 * Math.PI * radius;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-3 px-6 pb-12 select-none">
      <div className="text-center pb-3">
        <h2 className="text-pink-600 text-2xl font-bold">
          {nameB ? `${nameB}, Touch & Hold` : "Touch & Hold"}
        </h2>
        {nameA && (
          <p className="text-gray-500 text-sm mt-1">
            {nameA} wants to verify something 👀
          </p>
        )}
      </div>

      <div className="h-14 text-center">
        {progress > 0 && !taunt && (
          <>
            <p className="text-gray-700 font-medium">{step}</p>
            <p className="text-pink-600 font-bold text-lg">{Math.round(progress * 100)}%</p>
          </>
        )}
        {taunt && <p className="text-red-500 font-semibold animate-shake">{taunt}</p>}
        {progress === 0 && !taunt && (
          <p className="text-gray-400 text-sm">3 second finger dhore rakho 👆</p>
        )}
      </div>

      <div
        className="relative w-[220px] h-[220px] flex items-center justify-center cursor-pointer"
        style={{ touchAction: "none", WebkitTouchCallout: "none" }}
        onPointerDown={handlePressStart}
        onPointerUp={handlePressEnd}
        onPointerLeave={handlePressEnd}
        onPointerCancel={handlePressEnd}
        onContextMenu={(e) => e.preventDefault()}
      >
        <svg className="absolute inset-0 -rotate-90" width="220" height="220">
          <circle cx="110" cy="110" r={radius} stroke="#fce7f3" strokeWidth="10" fill="none" />
          <circle
            cx="110"
            cy="110"
            r={radius}
            stroke="#db2777"
            strokeWidth="10"
            strokeLinecap="round"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={circumference * (1 - progress)}
          />
        </svg>

        <div className="relative overflow-hidden rounded-full p-4">
          <IoFingerPrintSharp
            className={`text-8xl transition-transform duration-300 ${
              isPressed ? "scale-110 drop-shadow-lg" : "hover:text-pink-600"
            }`}
            style={{
              color: progress > 0 ? `hsl(330, ${60 + progress * 30}%, ${30 + progress * 22}%)` : undefined,
            }}
          />
          {isPressed && <div className="scan-line" />}
        </div>
      </div>
    </div>
  );
};

export default Fingerprint;
