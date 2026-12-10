import React from "react";

export function IconYarn({ size = 16, className }: { size?: number; className?: string }) {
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
      <circle cx="12" cy="12" r="11" fill="#2C8EBB" />
      <path
        d="M7 14c1.2-3 3.5-4.8 6.5-4.8 2.8 0 4.5 1.8 4.5 3.8 0 2-1.5 3.5-4.5 3.5-2.5 0-4-1.5-4-3.5 0-2.5 2.5-5.5 6.5-5.5M9.5 7.5l5 9"
        stroke="#FFFFFF"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
