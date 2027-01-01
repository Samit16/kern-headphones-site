import type { ReactNode } from "react";

interface BlurredIconSwapProps {
  active: boolean;
  activeIcon: ReactNode;
  inactiveIcon: ReactNode;
  className?: string;
}

export function BlurredIconSwap({
  active,
  activeIcon,
  inactiveIcon,
  className = "",
}: BlurredIconSwapProps) {
  return (
    <span
      className={`grid place-items-center relative ${className}`}
      aria-hidden="true"
    >
      <span
        className="col-start-1 row-start-1 transition-[opacity,transform,filter] duration-[220ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
        style={{
          opacity: active ? 1 : 0,
          transform: active ? "scale(1)" : "scale(0.8)",
          filter: active ? "blur(0px)" : "blur(4px)",
        }}
      >
        {activeIcon}
      </span>
      <span
        className="col-start-1 row-start-1 transition-[opacity,transform,filter] duration-[220ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
        style={{
          opacity: active ? 0 : 1,
          transform: active ? "scale(0.8)" : "scale(1)",
          filter: active ? "blur(4px)" : "blur(0px)",
        }}
      >
        {inactiveIcon}
      </span>
    </span>
  );
}
