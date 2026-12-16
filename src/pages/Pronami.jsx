import React from "react";
import MoneyAsk from "../components/MoneyAsk";

const PRONAMI = {
  // 4 steps; only the last one (৳10,000) is accepted
  rounds: [[20, 50, 100], [200, 500, 1000], [2000, 5000], [10000]],
  taunts: [
    "Eto kom? Ma Durga dekhchen kintu 👀",
    "Pronam ta free chilo na 😤",
    "Aro barao, Doshomi bole kotha 🪔",
  ],
  bg: "bg-gradient-to-b from-red-50 via-white to-amber-50",
  primary: "bg-red-600 shadow-red-200",
  accentText: "text-red-700",
  meterTrack: "bg-red-100",
  meterFill: "from-red-500 to-amber-400",
  icon: "🙏",
  floatEmojis: ["🪔", "🌺"],
  greeting: "Shubho Bijoya! 🪔",
  title: "Pronam korlam, ebar pronami dao 🙏",
  sendVerb: "dao 🙏",
  doneIcon: "🪔",
  doneEmojis: ["🪔", "🌺", "🥁", "🙏", "🍬"],
  doneTitle: "Ki boro mon tomar! 🥹",
  doneLine: "Ma Durga tomar onek mongol korun 🙏 Agami bochor aro beshi diyo kintu 😁",
  receiptTitle: "Pronami Receipt",
  method: "Mishti shoho cash e 🍬",
};

const Pronami = () => <MoneyAsk config={PRONAMI} />;

export default Pronami;
