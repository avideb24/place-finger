import React from "react";

// `inline` puts the credit at the end of the page instead of pinning it to the bottom
const Footer = ({ inline = false, dark = false }) => (
  <div
    className={
      inline
        ? `relative z-10 text-center text-xs pb-6 ${dark ? "text-white/60" : ""}`
        : "fixed left-1/2 -translate-x-1/2 bottom-3 text-xs z-20 whitespace-nowrap"
    }
  >
    Designed By
    <a
      href="https://avi-debnath.vercel.app/"
      className={`font-semibold ml-1 ${dark ? "text-white hover:text-[#FFB627]" : "hover:text-blue-600"}`}
      target="_blank"
      rel="noreferrer"
    >
      Avi Debnath
    </a>
  </div>
);

export default Footer;
