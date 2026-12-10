import React from "react";

export function IconV0({ size = 16, className }: { size?: number; className?: string }) {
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
      <rect width="24" height="24" rx="5" fill="#121214" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
      <path
        d="M6.5 8.5l2.8 7 2.7-7H10l-1.4 3.8L7.3 8.5H6.5zm7 0a3.2 3.2 0 0 0-3 3.5 3.2 3.2 0 0 0 3 3.5 3.2 3.2 0 0 0 3-3.5 3.2 3.2 0 0 0-3-3.5zm0 5.6a1.9 1.9 0 0 1-1.8-2.1 1.9 1.9 0 0 1 1.8-2.1 1.9 1.9 0 0 1 1.8 2.1 1.9 1.9 0 0 1-1.8 2.1z"
        fill="#FFFFFF"
      />
    </svg>
  );
}
