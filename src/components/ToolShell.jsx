import React from "react";
import { Link } from "react-router-dom";
import { IoChevronBack } from "react-icons/io5";
import Footer from "./Footer";

// Common page frame for every tool: background, back-to-home button, footer.
const ToolShell = ({ children, bg = "bg-gradient-to-b from-white to-pink-50" }) => (
  <div className={`min-h-[100dvh] w-full overflow-hidden relative ${bg}`}>
    <Link
      to="/"
      aria-label="All tools"
      className="glass fixed top-4 left-4 z-30 w-11 h-11 rounded-full flex items-center justify-center text-xl text-gray-800 active:scale-90 transition"
    >
      <IoChevronBack className="relative z-10" />
    </Link>
    {children}
    <Footer />
  </div>
);

export default ToolShell;
