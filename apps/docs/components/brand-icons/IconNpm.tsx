import React from "react";

export function IconNpm({ size = 16, className }: { size?: number; className?: string }) {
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
      <rect width="24" height="24" rx="4" fill="#CB3837" />
      <path
        d="M4 7.5h16v9H12.5v-6.5H9.5v6.5H4V7.5zm12 2.5h2v4h-2v-4z"
        fill="#FFFFFF"
      />
    </svg>
  );
}
