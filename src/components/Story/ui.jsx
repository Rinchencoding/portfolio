import PropTypes from "prop-types";
import { motion } from "framer-motion";

export const EASE = [0.32, 0.72, 0, 1];

// Heavy fade-up with a little blur, once, as content enters the viewport.
export const Reveal = ({ children, delay = 0, className = "", as = "div" }) => {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: 48, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 1.1, delay, ease: EASE }}
    >
      {children}
    </Tag>
  );
};

Reveal.propTypes = {
  children: PropTypes.node,
  delay: PropTypes.number,
  className: PropTypes.string,
  as: PropTypes.string,
};

export const Eyebrow = ({ children }) => (
  <span className="font-geistmono inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[10px] font-medium uppercase tracking-[0.22em] text-[#c9c1b2]">
    <span className="h-1 w-1 rounded-full bg-[#d9a65a]" />
    {children}
  </span>
);

Eyebrow.propTypes = { children: PropTypes.node };

export const ArrowUpRight = ({ className = "h-3.5 w-3.5" }) => (
  <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
    <path d="M4.5 11.5l7-7M5.5 4.5h6v6" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

ArrowUpRight.propTypes = { className: PropTypes.string };

// Pill button with its arrow nested in its own circle.
export const PillLink = ({ href, children, variant = "solid", onClick, external = false, type }) => {
  const solid = variant === "solid";
  const base = `group inline-flex items-center gap-3 rounded-full py-1.5 pl-6 pr-1.5 text-sm font-medium transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.98] ${
    solid
      ? "bg-[#ece6da] text-[#0b0d12] hover:bg-white"
      : "border border-white/15 bg-white/[0.03] text-[#ece6da] hover:border-white/30 hover:bg-white/[0.07]"
  }`;
  const icon = (
    <span
      className={`flex h-8 w-8 items-center justify-center rounded-full transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:-translate-y-[1px] group-hover:translate-x-1 group-hover:scale-105 ${
        solid ? "bg-[#0b0d12]/10" : "bg-white/10"
      }`}
    >
      <ArrowUpRight />
    </span>
  );
  if (!href) {
    return (
      <button type={type || "button"} onClick={onClick} className={base}>
        {children}
        {icon}
      </button>
    );
  }
  return (
    <a
      href={href}
      onClick={onClick}
      className={base}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
      {icon}
    </a>
  );
};

PillLink.propTypes = {
  href: PropTypes.string,
  children: PropTypes.node,
  variant: PropTypes.oneOf(["solid", "ghost"]),
  onClick: PropTypes.func,
  external: PropTypes.bool,
  type: PropTypes.string,
};

// Machined double frame: outer tray + inner core with concentric radius.
export const Bezel = ({ children, className = "", innerClassName = "" }) => (
  <div className={`rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-1.5 ${className}`}>
    <div
      className={`h-full overflow-hidden rounded-[calc(1.75rem-0.375rem)] bg-[#0b0e15]/90 shadow-[inset_0_1px_1px_rgba(255,255,255,0.08)] ${innerClassName}`}
    >
      {children}
    </div>
  </div>
);

Bezel.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
  innerClassName: PropTypes.string,
};
