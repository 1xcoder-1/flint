import React from "react";

export function IconCursor({ size = 16, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      <rect width="24" height="24" rx="5" fill="#17171C" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
      <path
        d="M12 4.5l6.5 3.8v7.4L12 19.5l-6.5-3.8V8.3L12 4.5z"
        fill="#26262E"
        stroke="#FFFFFF"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path d="M12 4.5v15M5.5 8.3L18.5 15.7M5.5 15.7L18.5 8.3" stroke="#FFFFFF" strokeWidth="1" strokeOpacity="0.4" />
    </svg>
  );
}
