import { motion, useMotionValue, useSpring } from "framer-motion";
import type { ReactNode, MouseEvent } from "react";
import { useRef } from "react";

type Variant = "filled" | "outline" | "ghost";

export function MagneticButton({
  children,
  href,
  onClick,
  variant = "filled",
  className = "",
  type = "button",
  disabled = false,
}: {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: Variant;
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18 });
  const sy = useSpring(y, { stiffness: 220, damping: 18 });

  const onMove = (e: MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.25);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.25);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  const styles: Record<Variant, string> = {
    filled: "bg-[#0a0a0a] text-white btn-fill",
    outline: "border border-[#0a0a0a]/80 text-[#0a0a0a] btn-fill",
    ghost: "text-[#0a0a0a] hover:text-[color:var(--green-dark)]",
  };

  const inner = (
    <motion.span
      style={{ x: sx, y: sy }}
      className={`relative inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-xs uppercase tracking-[0.22em] font-medium ${styles[variant]} ${className}`}
    >
      {children}
    </motion.span>
  );

  if (href) {
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        onMouseMove={onMove}
        onMouseLeave={reset}
        className="inline-block"
      >
        {inner}
      </a>
    );
  }
  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      onMouseMove={onMove}
      onMouseLeave={reset}
      onClick={onClick}
      disabled={disabled}
      className="inline-block disabled:cursor-not-allowed disabled:opacity-60"
      type={type}
    >
      {inner}
    </button>
  );
}