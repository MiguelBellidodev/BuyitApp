import React from "react";

interface BuyitLogoProps {
  className?: string;
  variant?: "full" | "icon" | "wordmark";
  size?: "sm" | "md" | "lg" | "xl";
  theme?: "light" | "dark" | "gradient";
}

export const BuyitLogo: React.FC<BuyitLogoProps> = ({
  className = "",
  variant = "full",
  size = "md",
  theme = "light",
}) => {
  // Dimensiones según tamaño
  const dimensions = {
    sm: { icon: 28, text: "text-lg", height: 28 },
    md: { icon: 38, text: "text-2xl", height: 38 },
    lg: { icon: 52, text: "text-3xl", height: 52 },
    xl: { icon: 72, text: "text-5xl", height: 72 },
  }[size];

  // Color del wordmark
  const textColor = theme === "dark" ? "text-white" : "text-[#131127]";

  // Isotipo 'b' estilizado con gradiente de alta definición
  const renderIcon = () => (
    <svg
      width={dimensions.icon}
      height={dimensions.icon}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0 transition-transform hover:scale-105 duration-300"
    >
      <defs>
        <linearGradient id="buyitBrandGrad" x1="15%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor="#FF6F61" />
          <stop offset="35%" stopColor="#FA709A" />
          <stop offset="65%" stopColor="#A855F7" />
          <stop offset="100%" stopColor="#6366F1" />
        </linearGradient>
        <filter id="buyitGlow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#A855F7" floodOpacity="0.3" />
        </filter>
      </defs>

      {/* Trazo orgánico de la letra 'b' de buyit */}
      <path
        d="M20 72C20 75.3137 22.6863 78 26 78H62C76.3594 78 88 66.3594 88 52C88 38.647 77.9404 27.6433 64.9757 26.1554C53.3051 24.816 41.5273 29.8037 34.0204 38.8353C26.5135 47.8669 20 60.123 20 72Z"
        stroke="url(#buyitBrandGrad)"
        strokeWidth="14"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M44 65C44 58 50 51 58 51C66 51 72 57 72 65C72 71 67 76 60 76C55 76 50 73 48 69"
        stroke="url(#buyitBrandGrad)"
        strokeWidth="14"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );

  if (variant === "icon") {
    return <div className={`inline-flex items-center ${className}`}>{renderIcon()}</div>;
  }

  if (variant === "wordmark") {
    return (
      <span
        className={`font-black tracking-tight select-none ${dimensions.text} ${textColor} ${className}`}
        style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}
      >
        buyit
      </span>
    );
  }

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {renderIcon()}
      <span
        className={`font-black tracking-tight ${dimensions.text} ${textColor}`}
        style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif", letterSpacing: "-0.04em" }}
      >
        buyit
      </span>
    </div>
  );
};
