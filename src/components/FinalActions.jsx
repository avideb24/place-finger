import React from "react";
import { Link } from "react-router-dom";
import ShareButton from "./ShareButton";

// The button row on every tool's final screen: Copy Link · Abar · Home.
// `primary` is the tool's accent (bg + shadow), `text` its accent text colour.
// `guard` (optional) returns false to swallow a click, e.g. right after a button ran away.
const FinalActions = ({
  onRestart,
  restartLabel = "Abar 🔁",
  primary = "bg-pink-600 shadow-pink-200",
  text = "text-pink-600",
  guard,
}) => {
  const ok = () => !guard || guard();
  const btn = "whitespace-nowrap px-3.5 py-3 rounded-2xl text-sm font-semibold active:scale-95 transition";

  return (
    <div className="relative z-10 flex flex-wrap justify-center gap-2 mt-2">
      <ShareButton onClickGuard={guard} className={`${btn} ${primary} text-white shadow-lg`} />
      <button onClick={() => ok() && onRestart()} className={`glass ${btn} ${text}`}>
        <span className="relative z-10">{restartLabel}</span>
      </button>
      <Link
        to="/"
        onClick={(e) => !ok() && e.preventDefault()}
        className={`glass ${btn} text-gray-800`}
      >
        <span className="relative z-10">Home 🏠</span>
      </Link>
    </div>
  );
};

export default FinalActions;
