import React, { useMemo } from "react";
import { FaHeart } from "react-icons/fa";

// Background items floating upward. Hearts by default, or pass `emojis`.
const FloatingHearts = ({ emojis, count = 14 }) => {
  const items = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        emoji: emojis ? emojis[i % emojis.length] : null,
        left: Math.random() * 100,
        delay: Math.random() * 6,
        duration: 5 + Math.random() * 5,
        size: 14 + Math.random() * 22,
      })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [count]
  );

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
      {items.map((h) => {
        const style = {
          left: `${h.left}%`,
          fontSize: h.size,
          animationDelay: `${h.delay}s`,
          animationDuration: `${h.duration}s`,
        };
        return h.emoji ? (
          <span key={h.id} className="floating-heart opacity-70" style={style}>
            {h.emoji}
          </span>
        ) : (
          <FaHeart key={h.id} className="floating-heart text-pink-400/60" style={style} />
        );
      })}
    </div>
  );
};

export default FloatingHearts;
