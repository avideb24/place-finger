import React, { useEffect, useRef, useState } from "react";
import ToolShell from "../components/ToolShell";
import FinalActions from "../components/FinalActions";

const SCAN_MS = 5500;

const STEPS = [
  "Face detect korchi... 👀",
  "Cuteness measure korchi... 🥰",
  "Ghumer hisab korchi... 😴",
  "Biryani level check... 🍛",
  "Brain khujchi... 🧠 (paoa jacche na)",
];

const TRAITS = [
  "Ghumkatur 😴",
  "Biryani 🍛",
  "Rag 😤",
  "Cuteness 🥰",
  "Overthinking 🤯",
  "Fake smile 🙂",
  "Bhab 😎",
  "Pagla 🤪",
  "Kipta 💰",
  "Late-latif ⏰",
];

const TITLES = [
  "Professional Ghumkatur",
  "Biryani Scientist",
  "Certified Overthinker",
  "Part-time Philosopher",
  "Netflix Specialist",
  "Reply-na-deya Champion",
  "Selfie Engineer",
  "Chief Gossip Officer",
];

const BAR_COLORS = ["bg-sky-500", "bg-violet-500", "bg-pink-500"];
const BG = "bg-gradient-to-b from-sky-50 via-white to-violet-50";

const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

// three random traits whose percentages add up to 100
const makeResult = () => {
  const names = shuffle(TRAITS).slice(0, 3);
  const weights = names.map(() => 1 + Math.random() * 3);
  const total = weights.reduce((s, w) => s + w, 0);
  const pcts = weights.map((w) => Math.round((w / total) * 100));
  pcts[0] += 100 - pcts.reduce((s, p) => s + p, 0);
  const traits = names.map((n, i) => ({ name: n, pct: pcts[i] })).sort((a, b) => b.pct - a.pct);
  return {
    traits,
    age: 3 + Math.floor(Math.random() * 75),
    title: TITLES[Math.floor(Math.random() * TITLES.length)],
  };
};

const FaceScan = () => {
  const [stage, setStage] = useState("intro"); // intro | scanning | result
  const [hasCamera, setHasCamera] = useState(null); // null = still asking
  const [progress, setProgress] = useState(0);
  const [photo, setPhoto] = useState(null);
  const [result, setResult] = useState(null);
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  const stopCamera = () => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
  };

  useEffect(() => stopCamera, []);

  const start = async () => {
    setStage("scanning");
    setHasCamera(null);
    setProgress(0);
    setPhoto(null);
    try {
      if (!navigator.mediaDevices?.getUserMedia) throw new Error("no camera api");
      streamRef.current = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user" },
        audio: false,
      });
      setHasCamera(true);
    } catch {
      setHasCamera(false);
    }
  };

  // attach the stream once the <video> exists
  useEffect(() => {
    if (stage === "scanning" && hasCamera && videoRef.current) {
      videoRef.current.srcObject = streamRef.current;
    }
  }, [stage, hasCamera]);

  // run the fake scan once we know whether the camera works
  useEffect(() => {
    if (stage !== "scanning" || hasCamera === null) return;
    const begin = performance.now();
    let raf;
    const step = (now) => {
      const p = Math.min(1, (now - begin) / SCAN_MS);
      setProgress(p);
      if (p < 1) {
        raf = requestAnimationFrame(step);
        return;
      }
      // take a snapshot (stays on this device, never uploaded)
      const video = videoRef.current;
      if (hasCamera && video?.videoWidth) {
        const canvas = document.createElement("canvas");
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        canvas.getContext("2d").drawImage(video, 0, 0);
        setPhoto(canvas.toDataURL("image/jpeg", 0.8));
      }
      stopCamera();
      setResult(makeResult());
      navigator.vibrate?.([60, 40, 120]);
      setStage("result");
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [stage, hasCamera]);

  const frame = (inner) => (
    <div className="relative w-64 h-64 rounded-full overflow-hidden glass">
      {inner}
    </div>
  );

  if (stage === "intro") {
    return (
      <ToolShell bg={BG}>
        <div className="relative z-10 min-h-[100dvh] flex flex-col items-center justify-center gap-6 px-6 pb-16 text-center">
          <div className="text-8xl animate-bob">🤖</div>
          <h1 className="text-3xl font-black text-gray-800">AI Face Scanner</h1>
          <p className="text-gray-600 max-w-xs">
            Chehara dekhe boyosh ar personality bole dibo. 100% "scientific" 🧪
          </p>
          <button
            onClick={start}
            className="px-8 py-4 rounded-2xl bg-sky-600 text-white font-bold text-lg shadow-lg shadow-sky-200 active:scale-95 transition"
          >
            Scan shuru 📷
          </button>
          <p className="text-xs text-gray-400 max-w-xs">
            🔒 Chobi kothao pathano hoy na, shudhu tomar phone-ei thake.
          </p>
        </div>
      </ToolShell>
    );
  }

  if (stage === "scanning") {
    const step = STEPS[Math.min(STEPS.length - 1, Math.floor(progress * STEPS.length))];
    return (
      <ToolShell bg={BG}>
        <div className="relative z-10 min-h-[100dvh] flex flex-col items-center justify-center gap-6 px-6 pb-16 text-center">
          <div className="h-14">
            <p className="text-gray-700 font-medium">
              {hasCamera === null ? "Camera on korchi... 📷" : step}
            </p>
            <p className="text-sky-600 font-bold text-lg">{Math.round(progress * 100)}%</p>
          </div>
          {frame(
            <>
              {hasCamera ? (
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="absolute inset-0 w-full h-full object-cover -scale-x-100"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center text-8xl">🙂</div>
              )}
              <div className="absolute inset-0 scan-grid" />
              <div className="scan-line" style={{ background: "linear-gradient(90deg, transparent, #0ea5e9, transparent)", boxShadow: "0 0 12px #0ea5e9" }} />
            </>
          )}
          {hasCamera === false && (
            <p className="text-sm text-gray-500 max-w-xs">
              Camera pai nai. Tobe chehara na dekheo bujhte parchi 😏
            </p>
          )}
        </div>
      </ToolShell>
    );
  }

  return (
    <ToolShell bg={BG}>
      <div className="relative z-10 min-h-[100dvh] flex flex-col items-center justify-center gap-5 px-6 pt-16 pb-16 text-center">
        {frame(
          photo ? (
            <img src={photo} alt="you" className="absolute inset-0 w-full h-full object-cover -scale-x-100" />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center text-8xl">😎</div>
          )
        )}

        <div className="animate-pop">
          <p className="text-gray-500 text-sm">Scan result</p>
          <h1 className="text-2xl font-black text-gray-800">{result.title}</h1>
          <p className="text-sky-700 font-semibold">Mental boyosh: {result.age} bochor 🧓</p>
        </div>

        <div className="glass w-full max-w-xs rounded-3xl p-5">
          <div className="relative z-10 flex flex-col gap-3 text-left">
            <p className="text-sm text-gray-600 text-center">Tumi asole...</p>
            {result.traits.map((t, i) => (
              <div key={t.name}>
                <div className="flex justify-between text-sm font-semibold text-gray-800">
                  <span>{t.name}</span>
                  <span>{t.pct}%</span>
                </div>
                <div className="h-2.5 bg-white/70 rounded-full overflow-hidden">
                  <div className={`h-full ${BAR_COLORS[i]} rounded-full`} style={{ width: `${t.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <FinalActions onRestart={start} primary="bg-sky-600 shadow-sky-200" text="text-sky-700" />
      </div>
    </ToolShell>
  );
};

export default FaceScan;
