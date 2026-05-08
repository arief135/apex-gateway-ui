import type { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  color: string;
}

export function Badge({ children, color }: BadgeProps) {
  return (
    <span
      style={{
        background: `${color}22`,
        color,
        border: `1px solid ${color}44`,
        borderRadius: 4,
        padding: "2px 8px",
        fontSize: 11,
        fontFamily: "IBM Plex Mono",
        letterSpacing: "0.04em",
      }}
    >
      {children}
    </span>
  );
}
