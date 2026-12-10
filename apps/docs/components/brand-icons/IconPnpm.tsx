import React from "react";

export function IconPnpm({ size = 16, className }: { size?: number; className?: string }) {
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
      <rect x="2" y="2" width="5.5" height="5.5" rx="1" fill="#F69220" />
      <rect x="9.25" y="2" width="5.5" height="5.5" rx="1" fill="#F69220" />
      <rect x="16.5" y="2" width="5.5" height="5.5" rx="1" fill="#F69220" />
      <rect x="9.25" y="9.25" width="5.5" height="5.5" rx="1" fill="#F69220" />
      <rect x="16.5" y="9.25" width="5.5" height="5.5" rx="1" fill="#FFBA00" />
      <rect x="2" y="16.5" width="5.5" height="5.5" rx="1" fill="#4E4E4E" />
      <rect x="9.25" y="16.5" width="5.5" height="5.5" rx="1" fill="#F69220" />
      <rect x="16.5" y="16.5" width="5.5" height="5.5" rx="1" fill="#F69220" />
    </svg>
  );
}
