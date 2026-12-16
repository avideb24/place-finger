import React from "react";
import MoneyAsk from "../components/MoneyAsk";

const SALAMI = {
  // 4 steps; only the last one (৳10,000) is accepted
  rounds: [[20, 50, 100], [200, 500, 1000], [2000, 5000], [10000]],
  taunts: [
    "Eta salami na, bhikkha 😤",
    "Aro barao! Ami ki choto? 😒",
    "Hmm... kachakachi, kintu na 🤨",
  ],
  bg: "bg-gradient-to-b from-emerald-50 via-white to-amber-50",
  primary: "bg-emerald-600 shadow-emerald-200",
  accentText: "text-emerald-700",
  meterTrack: "bg-emerald-100",
  meterFill: "from-emerald-400 to-amber-400",
  icon: "🌙",
  floatEmojis: ["🌙", "⭐"],
  greeting: "Eid Mubarak!",
  title: "Salami pathao 💸",
  sendVerb: "pathao 💸",
  doneIcon: "🤲",
  doneEmojis: ["🌙", "💵", "⭐", "🕌"],
  doneTitle: "Alhamdulillah!",
  doneLine: "Eto boro mon tomar, jantam na 🥹 Allah tomar bhalo korun!",
  receiptTitle: "Salami Receipt",
  method: "Eid er din cash e 😁",
};

const Salami = () => <MoneyAsk config={SALAMI} />;

export default Salami;
