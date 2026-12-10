import React from "react";

export function IconBun({ size = 16, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      <path
        d="M16 4.5c-5.8 0-10.2 4.4-11.8 9C2.7 18 4 23.5 8.2 26.5c2.3 1.6 5 2.3 7.8 2.3s5.5-.7 7.8-2.3c4.2-3 5.5-8.5 4-13-1.6-4.6-6-9-11.8-9z"
        fill="#FBF0DF"
      />
      <path
        d="M16 4.5c.8 1.8 1.8 3.5 3.2 4.8M16 4.5c-.8 1.8-1.8 3.5-3.2 4.8M16 4.5v5"
        stroke="#D4A373"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="11.5" cy="18" r="1.5" fill="#2E241E" />
      <circle cx="20.5" cy="18" r="1.5" fill="#2E241E" />
      <ellipse cx="8.5" cy="20" rx="2" ry="1.2" fill="#F4A79D" opacity="0.85" />
      <ellipse cx="23.5" cy="20" rx="2" ry="1.2" fill="#F4A79D" opacity="0.85" />
      <path
        d="M14.5 20.5c.9.8 2.1.8 3 0"
        stroke="#2E241E"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
