import React from "react";

export function IconClaude({ size = 16, className }: { size?: number; className?: string }) {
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
      <circle cx="12" cy="12" r="11" fill="#241713" stroke="rgba(217, 119, 87, 0.45)" strokeWidth="1" />
      <path
        d="M12 6.5v11M6.5 12h11M8.1 8.1l7.8 7.8M8.1 15.9l7.8-7.8"
        stroke="#D97757"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="12" cy="12" r="2" fill="#D97757" />
    </svg>
  );
}
