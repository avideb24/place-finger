import React, { useState } from "react";
import ToolShell from "./ToolShell";
import Confetti from "./Confetti";
import FloatingHearts from "./FloatingHearts";
import FinalActions from "./FinalActions";

const taka = (n) => `৳${n.toLocaleString("en-IN")}`;

/*
  "Send me money" prank shared by Eid Salami and Pronami.
  Every round offers bigger amounts; whatever is picked is "too low" until the
  last round, which is accepted. All text and colours come from `config`.
*/
const MoneyAsk = ({ config: c }) => {
  const [round, setRound] = useState(0);
  const [selected, setSelected] = useState(null);
  const [taunt, setTaunt] = useState("");
  const [tauntKey, setTauntKey] = useState(0);
  const [done, setDone] = useState(false);

  const rounds = c.rounds;
  const isLast = round === rounds.length - 1;
  const finalAmount = rounds.at(-1).at(-1);

  const send = () => {
    if (selected == null) return;
    if (!isLast) {
      setTaunt(c.taunts[round % c.taunts.length]);
      setTauntKey((k) => k + 1);
      setRound((r) => r + 1);
      setSelected(null);
      navigator.vibrate?.(150);
      return;
    }
    navigator.vibrate?.([80, 60, 200]);
    setDone(true);
  };

  const restart = () => {
    setRound(0);
    setSelected(null);
    setTaunt("");
    setDone(false);
  };

  if (done) {
    return (
      <ToolShell bg={c.bg}>
        <FloatingHearts emojis={c.doneEmojis} />
        <Confetti />
        <div className="relative z-10 min-h-[100dvh] flex flex-col items-center justify-center gap-4 px-6 pt-16 pb-16 text-center">
          <div className="text-7xl animate-pop">{c.doneIcon}</div>
          <h1 className={`text-3xl font-black ${c.accentText}`}>{c.doneTitle}</h1>
          <p className="text-gray-700 font-medium max-w-xs">{c.doneLine}</p>

          <div className="glass w-full max-w-xs rounded-3xl p-5 text-left">
            <div className="relative z-10 flex flex-col gap-2 text-sm text-gray-700">
              <p className="text-center font-bold text-gray-900 text-base">🧾 {c.receiptTitle}</p>
              <div className="flex justify-between"><span>Amount</span><b>{taka(finalAmount)}</b></div>
              <div className="flex justify-between"><span>Status</span><b className="text-amber-600">Pending ⏳</b></div>
              <div className="flex justify-between gap-3"><span>Method</span><b className="text-right">{c.method}</b></div>
              <div className="flex justify-between"><span>Refund</span><b>Not allowed 🚫</b></div>
            </div>
          </div>

          <FinalActions onRestart={restart} primary={c.primary} text={c.accentText} />
        </div>
      </ToolShell>
    );
  }

  return (
    <ToolShell bg={c.bg}>
      <FloatingHearts emojis={c.floatEmojis} count={8} />
      <div className="relative z-10 min-h-[100dvh] flex flex-col items-center justify-center gap-5 px-6 pb-16 text-center select-none">
        <div className="text-7xl animate-bob">{c.icon}</div>
        <p className={`${c.accentText} font-semibold tracking-wide`}>{c.greeting}</p>
        <h1 className="text-3xl font-black text-gray-800">{c.title}</h1>

        {/* generosity meter */}
        <div className="w-full max-w-xs">
          <div className="flex justify-between text-xs text-gray-500 mb-1">
            <span>Kipta 🪙</span>
            <span>Dildar 💰</span>
          </div>
          <div className={`h-3 rounded-full overflow-hidden ${c.meterTrack}`}>
            <div
              className={`h-full bg-gradient-to-r ${c.meterFill} transition-[width] duration-500`}
              style={{ width: `${((round + 1) / rounds.length) * 100}%` }}
            />
          </div>
        </div>

        <p key={`taunt-${tauntKey}`} className={`min-h-6 font-semibold text-red-500 ${taunt ? "animate-shake" : ""}`}>
          {taunt}
        </p>

        <div key={`round-${round}`} className="flex flex-wrap justify-center gap-3 max-w-sm animate-pop">
          {rounds[round].map((amount) => (
            <button
              key={amount}
              onClick={() => setSelected(amount)}
              className={`px-5 py-3 rounded-2xl font-bold text-lg transition active:scale-95 ${
                selected === amount ? `${c.primary} text-white shadow-lg scale-105` : "glass text-gray-800"
              }`}
            >
              <span className="relative z-10">{taka(amount)}</span>
            </button>
          ))}
        </div>

        <button
          onClick={send}
          disabled={selected == null}
          className={`mt-2 px-8 py-4 rounded-2xl ${c.primary} text-white font-bold text-lg shadow-lg active:scale-95 transition disabled:opacity-40 disabled:shadow-none`}
        >
          {selected == null ? "Amount select koro 👆" : `${taka(selected)} ${c.sendVerb}`}
        </button>
      </div>
    </ToolShell>
  );
};

export default MoneyAsk;
