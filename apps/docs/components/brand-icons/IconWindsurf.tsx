import React from "react";

export function IconWindsurf({ size = 16, className }: { size?: number; className?: string }) {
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
      <circle cx="12" cy="12" r="11" fill="#0A181B" stroke="rgba(0, 209, 178, 0.45)" strokeWidth="1" />
      <path
        d="M5.5 13.5c1.8-3.5 4.5-5.5 7.5-5.5 3 0 4.5 2 4.5 3.5 0 2-2 3.5-5.5 3.5-2.5 0-4.5-1.5-6.5-1.5z"
        fill="#00D1B2"
      />
    </svg>
  );
}
