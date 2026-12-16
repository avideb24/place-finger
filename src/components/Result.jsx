import React, { useEffect, useMemo, useRef, useState } from 'react';
import { FaHeart } from 'react-icons/fa';
import { IoVolumeHigh, IoVolumeMute } from 'react-icons/io5';
import Lottie from 'lottie-react';
import marriedImg from '../assets/married.jpg';
import animation from '../assets/animation.json';
import music from '../assets/music.mp3';
import FloatingHearts from './FloatingHearts';
import FinalActions from './FinalActions';

const DIVORCE_REPLIES = [
  'Divorce not available in your region 🚫',
  'Server busy. Try after 50 years ⏳',
  'Ei button ta tomake dhorte dibe na 😜',
  'Request rejected by Ma 👩',
  'Error 404: Divorce not found',
];

const Result = ({ onRestart }) => {
  const audioRef = useRef(null);
  const [muted, setMuted] = useState(false);
  const [divorceOffset, setDivorceOffset] = useState({ x: 0, y: 0 });
  const [divorceTries, setDivorceTries] = useState(0);

  const certificateNo = useMemo(() => Math.floor(100000 + Math.random() * 900000), []);
  const today = useMemo(
    () => new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }),
    []
  );

  useEffect(() => {
    const audio = audioRef.current;
    audio?.play().catch((e) => console.log('Autoplay blocked:', e));
    return () => audio?.pause();
  }, []);

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = !muted;
    if (audio.paused) audio.play().catch(() => {});
    setMuted(!muted);
  };

  // ignore the ghost click that lands on a neighbour button after Divorce runs away (phones)
  const lastRunRef = useRef(0);
  const justRan = () => performance.now() - lastRunRef.current < 500;

  const divorceRef = useRef(null);

  // jump somewhere random but always stay inside the screen
  const runAway = () => {
    lastRunRef.current = performance.now();
    const el = divorceRef.current;
    if (!el) return;
    // where the button sits without any offset (transform doesn't change offsetLeft/Top)
    const parent = el.offsetParent.getBoundingClientRect();
    const baseX = parent.left + el.offsetLeft;
    const baseY = parent.top + el.offsetTop;
    const margin = 12;
    const minX = margin - baseX;
    const maxX = window.innerWidth - margin - el.offsetWidth - baseX;
    const minY = Math.max(70 - baseY, -220); // keep below the top buttons
    const maxY = Math.min(window.innerHeight - 50 - el.offsetHeight - baseY, 90); // above the footer
    setDivorceOffset({
      x: minX + Math.random() * Math.max(0, maxX - minX),
      y: minY + Math.random() * Math.max(0, maxY - minY),
    });
    setDivorceTries((t) => t + 1);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 pb-14 relative">
      <FloatingHearts />
      <audio ref={audioRef} src={music} loop />

      <button
        onClick={toggleMute}
        className="fixed top-4 right-4 z-20 text-2xl text-pink-600 bg-white/80 rounded-full p-2 shadow"
        aria-label={muted ? 'Unmute' : 'Mute'}
      >
        {muted ? <IoVolumeMute /> : <IoVolumeHigh />}
      </button>

      <div className="flex flex-col items-center gap-4 relative max-w-sm w-full">
        {/* confetti animation */}
        <div className="absolute w-full h-full left-0 top-0 z-0 pointer-events-none">
          <Lottie animationData={animation} />
        </div>

        <FaHeart className="text-pink-600 text-6xl animate-pulse z-10" />
        <h2 className="text-2xl font-bold text-gray-800 text-center z-10 animate-pop">
          We Are Married Now 😁
        </h2>
        <img src={marriedImg} className="w-full h-52 object-contain z-10" alt="married" />

        <div className="z-10 w-full border-2 border-dashed border-pink-300 rounded-xl bg-white/80 px-4 py-3 text-center text-sm text-gray-600">
          <p className="font-semibold text-gray-800">📜 Official Fingerprint Certificate</p>
          <p>No. #{certificateNo} · {today}</p>
          <p className="text-xs mt-1">Fingerprint diyecho, ekhon r ferot neya jabe na 🔏</p>
        </div>

        <FinalActions onRestart={onRestart} guard={() => !justRan()} />

        <button
          ref={divorceRef}
          onPointerEnter={runAway}
          onPointerDown={(e) => {
            e.preventDefault();
            runAway();
          }}
          className="relative z-20 px-4 py-2 rounded-xl bg-gray-200 text-gray-600 font-semibold whitespace-nowrap transition-transform duration-200"
          style={{ transform: `translate(${divorceOffset.x}px, ${divorceOffset.y}px)` }}
        >
          Divorce 💔
        </button>
        {/* {divorceTries > 0 && (
          <p className={`z-10 text-sm text-red-500 font-medium h-5`}>
            {DIVORCE_REPLIES[(divorceTries - 1) % DIVORCE_REPLIES.length]}
          </p>
        )} */}
        <p className={`${divorceTries > 0 ? "opacity-100" : "opacity-0"} z-10 text-sm text-red-500 font-semibold h-5`}>
            {DIVORCE_REPLIES[(divorceTries - 1) % DIVORCE_REPLIES.length]}
          </p>
      </div>
    </div>
  );
};

export default Result;
