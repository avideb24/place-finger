import React, { useState } from "react";

// Copies the current page link (without any ?query) to the clipboard.
const ShareButton = ({ className = "", label = "Copy Link 🔗", onClickGuard }) => {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    if (onClickGuard && !onClickGuard()) return;
    const url = `${window.location.origin}${window.location.pathname}`;
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      window.prompt("Link ta copy koro:", url);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <button onClick={copy} className={className}>
      {copied ? "Copied ✅" : label}
    </button>
  );
};

export default ShareButton;
