import React from "react";
import Lottie from "lottie-react";
import animation from "../assets/animation.json";

const Confetti = () => (
  <div className="pointer-events-none fixed inset-0 z-0 flex items-center justify-center">
    <Lottie animationData={animation} className="w-full max-w-xl" />
  </div>
);

export default Confetti;
