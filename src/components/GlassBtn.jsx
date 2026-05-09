import { useState } from "react";
import { Link } from "react-router-dom";

const GlassBtn = ({
  to,
  onClick,
  children,
  className = "",
  variant = "dark",
  type = "button",
  disabled,
  onceOnly = false,
}) => {
  const [clicado, setClicado] = useState(false);

  const handleClick = (e) => {
    if (onceOnly) setClicado(true);
    onClick?.(e);
  };

  const baseStyle =
    "inline-flex items-center justify-center px-8 py-3.5 transition-all duration-300 font-light uppercase text-[10px] tracking-[0.25em] disabled:opacity-30 disabled:pointer-events-none";
  const variants = {
    dark: "bg-neutral-950 text-white border border-neutral-950 hover:bg-neutral-800",
    outline:
      "bg-transparent text-neutral-900 border border-neutral-300 hover:border-neutral-900",
    ghost: "bg-transparent text-neutral-400 hover:text-neutral-900",
  };
  const combinedStyle = `${baseStyle} ${variants[variant]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={combinedStyle}>
        {children}
      </Link>
    );
  }

  return (
    <button
      onClick={handleClick}
      className={combinedStyle}
      type={type}
      disabled={disabled || clicado}
    >
      {children}
    </button>
  );
};

export default GlassBtn;
