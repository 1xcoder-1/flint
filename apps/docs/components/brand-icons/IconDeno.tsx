import React from "react";

export function IconDeno({ size = 16, className }: { size?: number; className?: string }) {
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
      <circle cx="12" cy="12" r="11" fill="#0D0D11" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
      <path
        d="M7 16.5c.8-3.5 3.5-6.5 7.5-6.5h2v3c-2.5 0-4.5 1.5-5 5H7zm6.5-5.5V8c1.5 0 2.5 1 2.5 2.5h-2.5z"
        fill="#FFFFFF"
      />
    </svg>
  );
}
