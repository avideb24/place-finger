import React, { useState } from "react";
import { Link } from "react-router-dom";
import { IoLinkOutline } from "react-icons/io5";
import logo from "../assets/logo-mark.webp";
import Footer from "../components/Footer";

// Each tool owns one soft colour that glows faintly behind its glass tile.
const TOOLS = [
  {
    path: "/fingerprint",
    emoji: "👆",
    title: "Fingerprint Biye",
    desc: "Angul chepe dhorlei biye. Ferot nai.",
    color: "#F9A8D4",
    span: "col-span-2 h-[9.5rem] sm:h-auto sm:row-span-2",
    hero: true,
  },
  {
    path: "/propose",
    emoji: "💍",
    title: "Marry Me?",
    desc: "No button dhora jay na.",
    color: "#FDBA74",
  },
  {
    path: "/gift",
    emoji: "🎁",
    title: "Gift Box",
    desc: "Box er bhetore box...",
    color: "#FCD34D",
  },
  {
    path: "/face-scan",
    emoji: "🤖",
    title: "AI Face Scanner",
    desc: "Chehara dekhe personality bole dey.",
    color: "#5EEAD4",
    span: "col-span-2 h-[6.75rem]",
    wide: true,
  },
  {
    path: "/salami",
    emoji: "🌙",
    title: "Eid Salami",
    desc: "Joto dibe, toto kom.",
    color: "#86EFAC",
    span: "h-[8.75rem] sm:h-[10rem] sm:col-span-2",
  },
  {
    path: "/pronami",
    emoji: "🙏",
    title: "Bijoya Pronami",
    desc: "Pronam korlam, taka dao.",
    color: "#FCA5A5",
    span: "h-[8.75rem] sm:h-[10rem] sm:col-span-2",
  },
];

// Each icon floats on its own rhythm so the tiles never move in sync.
const emojiMotion = (i, tilt) => ({
  "--tilt": `${tilt}deg`,
  animationDuration: `${3.4 + (i % 3) * 0.6}s`,
  animationDelay: `${-i * 0.7}s`,
});

const Home = () => {
  const [toast, setToast] = useState("");

  const copyLink = async (e, tool) => {
    e.preventDefault();
    e.stopPropagation();
    const url = `${window.location.origin}${tool.path}`;
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      window.prompt("Link ta copy koro:", url);
    }
    setToast(`${tool.title} link copied`);
    setTimeout(() => setToast(""), 1800);
  };

  const linkButton = (tool) => (
    <button
      onClick={(e) => copyLink(e, tool)}
      aria-label={`Copy ${tool.title} link`}
      className="w-8 h-8 shrink-0 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-base active:scale-90 transition"
    >
      <IoLinkOutline />
    </button>
  );

  return (
    <div className="home min-h-[100dvh] w-full relative overflow-hidden text-[#F5F3FF]">
      <div className="home-bg pointer-events-none fixed inset-0" aria-hidden="true" />

      <main className="relative z-10 mx-auto max-w-4xl px-5 pt-6 pb-6 sm:pt-12">
        <div className="flex items-center gap-2.5">
          <img src={logo} alt="" width="44" height="44" className="w-11 h-11 drop-shadow-[0_4px_12px_rgba(249,142,96,0.35)]" />
          <span className="text-2xl font-extrabold tracking-[0.12em]">TUKI</span>
        </div>

        <h1 className="mt-5 text-[2.05rem] sm:text-5xl leading-[1.02] font-extrabold tracking-[-0.02em]">
          Kar sathe moja
          <br />
          korbe aaj? <span className="inline-block -rotate-12">😈</span>
        </h1>
        <p className="mt-2.5 text-sm sm:text-base text-white/60">
          Tool bachho, link copy koro, bondhuke pathao.
        </p>

        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
          {TOOLS.map((tool, i) => (
            <Link
              key={tool.path}
              to={tool.path}
              className={`tile group rounded-[26px] p-3.5 flex flex-col justify-between active:scale-[0.97] transition-transform duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                tool.span || "h-[8.75rem] sm:h-[10rem]"
              }`}
            >
              <span className="tile-glow" style={{ background: tool.color }} aria-hidden="true" />

              {tool.wide ? (
                // wide tile: emoji, text and link button in one row
                <div className="flex items-center gap-3.5 h-full">
                  <span
                    className="tile-emoji text-5xl leading-none drop-shadow-[0_6px_14px_rgba(0,0,0,0.35)]"
                    style={emojiMotion(i, -6)}
                    aria-hidden="true"
                  >
                    {tool.emoji}
                  </span>
                  <div className="flex-1 min-w-0">
                    <h2 className="font-bold text-[1.15rem] leading-[1.05] tracking-tight">{tool.title}</h2>
                    <p className="mt-1 text-[12.5px] text-white/60 leading-snug">{tool.desc}</p>
                  </div>
                  {linkButton(tool)}
                </div>
              ) : (
                <>
                  <div className="flex items-start justify-between">
                    <span
                      className={`tile-emoji inline-block leading-none drop-shadow-[0_6px_14px_rgba(0,0,0,0.35)] ${
                        tool.hero ? "text-6xl" : "text-4xl"
                      }`}
                      style={emojiMotion(i, tool.hero ? -12 : -6)}
                      aria-hidden="true"
                    >
                      {tool.emoji}
                    </span>
                    {linkButton(tool)}
                  </div>
                  <div>
                    <h2
                      className={`font-bold leading-[1.05] tracking-tight ${
                        tool.hero ? "text-[1.6rem] sm:text-4xl" : "text-[1.05rem]"
                      }`}
                    >
                      {tool.title}
                    </h2>
                    <p className={`mt-1 text-white/60 leading-snug ${tool.hero ? "text-sm" : "text-[12.5px]"}`}>
                      {tool.desc}
                    </p>
                  </div>
                </>
              )}
            </Link>
          ))}
        </div>
      </main>

      {toast && (
        <div
          role="status"
          className="tile fixed left-1/2 -translate-x-1/2 bottom-6 z-30 rounded-full px-5 py-2.5 text-sm font-semibold animate-pop whitespace-nowrap"
        >
          ✅ {toast}
        </div>
      )}

      <Footer inline dark />
    </div>
  );
};

export default Home;
