"use client";

import React from "react";

interface ShinyTextProps {
  children: React.ReactNode;
  className?: string;
  shimmerWidth?: number;
  speed?: number;
}

export function ShinyText({
  children,
  className = "",
  shimmerWidth = 120,
  speed = 4,
}: ShinyTextProps) {
  return (
    <>
      <span
        className={`shiny-text ${className}`}
        style={
          {
            "--shiny-width": `${shimmerWidth}px`,
            "--shiny-speed": `${speed}s`,
          } as React.CSSProperties
        }
      >
        {children}
      </span>

      <style jsx global>{`
        .shiny-text {
          display: inline;
          background-clip: text;
          -webkit-background-clip: text;
          background-repeat: no-repeat;
          background-size: var(--shiny-width) 100%;
          background-image: linear-gradient(
            90deg,
            transparent,
            rgba(252, 165, 165, 0.9) 50%,
            transparent
          );
          animation: shiny-sweep var(--shiny-speed) infinite ease-in-out;
        }

        @keyframes shiny-sweep {
          0% {
            background-position: calc(-100% - var(--shiny-width)) 0;
          }
          40% {
            background-position: calc(100% + var(--shiny-width)) 0;
          }
          100% {
            background-position: calc(100% + var(--shiny-width)) 0;
          }
        }
      `}</style>
    </>
  );
}