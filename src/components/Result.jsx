import React, { useEffect, useMemo, useRef, useState } from 'react';
import { FaHeart } from 'react-icons/fa';
import { IoVolumeHigh, IoVolumeMute } from 'react-icons/io5';
import Lottie from 'lottie-react';
import marriedImg from '../assets/married.jpg';
import animation from '../assets/animation.json';
import music from '../assets/music.mp3';

const DIVORCE_REPLIES = [
  'Divorce not available in your region 🚫',
  'Server busy. Try after 50 years ⏳',
  'Ei button ta tomake dhorte dibe na 😜',
  'Request rejected by Ma 👩',
  'Error 404: Divorce not found',
];

const FloatingHearts = () => {
  const hearts = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 6,
        duration: 5 + Math.random() * 5,
        size: 14 + Math.random() * 22,
      })),
    []
  );
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
      {hearts.map((h) => (
        <FaHeart
          key={h.id}
          className="floating-heart text-pink-400/60"
          style={{
            left: `${h.left}%`,
            fontSize: h.size,
            animationDelay: `${h.delay}s`,
            animationDuration: `${h.duration}s`,
          }}
        />
      ))}
    </div>
  );
};

const Result = ({ nameA, nameB, onRestart }) => {
  const audioRef = useRef(null);
  const [muted, setMuted] = useState(false);
  const [divorceOffset, setDivorceOffset] = useState({ x: 0, y: 0 });
  const [divorceTries, setDivorceTries] = useState(0);
  const [shareMsg, setShareMsg] = useState('');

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

  const runAway = () => {
    const range = Math.min(window.innerWidth, 500) / 2 - 60;
    setDivorceOffset({
      x: (Math.random() * 2 - 1) * range,
      y: (Math.random() * 2 - 1) * 120,
    });
    setDivorceTries((t) => t + 1);
  };

  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: 'We are married 💍', url });
      } else {
        await navigator.clipboard.writeText(url);
        setShareMsg('Link copied ✅');
        setTimeout(() => setShareMsg(''), 1500);
      }
    } catch {
      /* user cancelled share */
    }
  };

  const couple = nameA && nameB ? `${nameA} ❤️ ${nameB}` : nameA || nameB || '';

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
        {couple && <p className="text-xl font-semibold text-pink-600 z-10 text-center">{couple}</p>}
        <h2 className="text-2xl font-bold text-gray-800 text-center z-10 animate-pop">
          We Are Married Now 😁
        </h2>
        <img src={marriedImg} className="w-full h-52 object-contain z-10" alt="married" />

        <div className="z-10 w-full border-2 border-dashed border-pink-300 rounded-xl bg-white/80 px-4 py-3 text-center text-sm text-gray-600">
          <p className="font-semibold text-gray-800">📜 Official Fingerprint Certificate</p>
          <p>No. #{certificateNo} · {today}</p>
          <p className="text-xs mt-1">Fingerprint diyecho, ekhon r ferot neya jabe na 🔏</p>
        </div>

        <div className="z-10 flex gap-3 mt-2 items-center">
          <button
            onClick={share}
            className="px-4 py-2 rounded-xl bg-pink-600 text-white font-semibold hover:bg-pink-700 active:scale-95 transition"
          >
            {shareMsg || 'Share 💌'}
          </button>
          <button
            onClick={onRestart}
            className="px-4 py-2 rounded-xl border-2 border-pink-600 text-pink-600 font-semibold hover:bg-pink-50 active:scale-95 transition"
          >
            Abar 🔁
          </button>
          <button
            onPointerEnter={runAway}
            onPointerDown={(e) => {
              e.preventDefault();
              runAway();
            }}
            className="px-4 py-2 rounded-xl bg-gray-200 text-gray-600 font-semibold transition-transform duration-200"
            style={{ transform: `translate(${divorceOffset.x}px, ${divorceOffset.y}px)` }}
          >
            Divorce 💔
          </button>
        </div>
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
