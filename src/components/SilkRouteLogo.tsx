import React from "react";

interface LogoProps {
  className?: string; // Sizing of the icon grid
  showText?: boolean;
  textColor?: "light" | "gold" | "dark";
  variant?: "horizontal" | "vertical";
}

export function SilkRouteIcon({ className = "h-16 w-12" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 160 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Circle 1: Row 1, Col 1 (Black/Charcoal, Top-Half block, lower-half dots) */}
      <g id="Circle_1">
        <circle cx="45" cy="45" r="35" fill="#1C1C1C" />
        {/* Horizontal dividing line */}
        <line x1="10" y1="45" x2="80" y2="45" stroke="#F8F6F0" strokeWidth="1" opacity="0.3" />
        {/* Vertical dividing line */}
        <line x1="45" y1="45" x2="45" y2="80" stroke="#F8F6F0" strokeWidth="1" opacity="0.3" />
        {/* Upper half fill */}
        <path d="M10 45C10 25.67 25.67 10 45 10C64.33 10 80 25.67 80 45H10Z" fill="#111111" />
        {/* Dots in lower quadrants */}
        <circle cx="28" cy="62" r="3.5" fill="#F8F6F0" />
        <circle cx="62" cy="62" r="3.5" fill="#F8F6F0" />
      </g>

      {/* Circle 2: Row 1, Col 2 (Black circle with intricate concentric compass grid) */}
      <g id="Circle_2">
        <circle cx="115" cy="45" r="35" fill="#1C1C1C" />
        <circle cx="115" cy="45" r="28" stroke="#F8F6F0" strokeWidth="0.8" opacity="0.4" />
        <circle cx="115" cy="45" r="20" stroke="#F8F6F0" strokeWidth="0.8" opacity="0.4" />
        <circle cx="115" cy="45" r="12" stroke="#F8F6F0" strokeWidth="0.8" opacity="0.4" />
        {/* Cross coordinates */}
        <line x1="115" y1="10" x2="115" y2="80" stroke="#F8F6F0" strokeWidth="0.8" opacity="0.5" />
        <line x1="80" y1="45" x2="150" y2="45" stroke="#F8F6F0" strokeWidth="0.8" opacity="0.5" />
        {/* Diagonals */}
        <line x1="90.25" y1="20.25" x2="139.75" y2="69.75" stroke="#F8F6F0" strokeWidth="0.8" opacity="0.3" />
        <line x1="139.75" y1="20.25" x2="90.25" y2="69.75" stroke="#F8F6F0" strokeWidth="0.8" opacity="0.3" />
        {/* Curved petals */}
        <path d="M115 17C121 27 127 39 115 45C103 39 109 27 115 17Z" stroke="#F8F6F0" strokeWidth="0.6" opacity="0.3" />
        <path d="M115 73C121 63 127 51 115 45C103 51 109 63 115 73Z" stroke="#F8F6F0" strokeWidth="0.6" opacity="0.3" />
        <path d="M87 45C97 51 109 57 115 45C109 33 97 39 87 45Z" stroke="#F8F6F0" strokeWidth="0.6" opacity="0.3" />
        <path d="M143 45C133 51 121 57 115 45C121 33 133 39 143 45Z" stroke="#F8F6F0" strokeWidth="0.6" opacity="0.3" />
      </g>

      {/* Circle 3: Row 2, Col 1 (Premium Gold with intricate geometric petal grids) */}
      <g id="Circle_3">
        <circle cx="45" cy="115" r="35" fill="#D4AF37" />
        <circle cx="45" cy="115" r="28" stroke="#F8F6F0" strokeWidth="1" opacity="0.6" />
        {/* Central petal patterns */}
        <path d="M45 87C45 101 59 115 45 115C31 115 45 101 45 87Z" stroke="#F8F6F0" strokeWidth="0.9" opacity="0.7" />
        <path d="M45 143C45 129 59 115 45 115C31 115 45 129 45 143Z" stroke="#F8F6F0" strokeWidth="0.9" opacity="0.7" />
        <path d="M17 115C31 115 45 129 45 115C45 101 31 115 17 115Z" stroke="#F8F6F0" strokeWidth="0.9" opacity="0.7" />
        <path d="M73 115C59 115 45 129 45 115C45 101 59 115 73 115Z" stroke="#F8F6F0" strokeWidth="0.9" opacity="0.7" />
        {/* Diagonal lines linking center */}
        <line x1="20.25" y1="90.25" x2="69.75" y2="139.75" stroke="#F8F6F0" strokeWidth="0.8" opacity="0.5" />
        <line x1="69.75" y1="90.25" x2="20.25" y2="139.75" stroke="#F8F6F0" strokeWidth="0.8" opacity="0.5" />
      </g>

      {/* Circle 4: Row 2, Col 2 (Navy Blue with cross and offset dots) */}
      <g id="Circle_4">
        <circle cx="115" cy="115" r="35" fill="#203354" />
        <line x1="115" y1="80" x2="115" y2="150" stroke="#F8F6F0" strokeWidth="1" opacity="0.5" />
        <line x1="80" y1="115" x2="150" y2="115" stroke="#F8F6F0" strokeWidth="1" opacity="0.5" />
        {/* Standard specific dots */}
        <circle cx="102" cy="102" r="3.5" fill="#F8F6F0" />
        <circle cx="128" cy="128" r="3.5" fill="#F8F6F0" />
      </g>

      {/* Circle 5: Row 3, Col 1 (Navy Blue circle with fine mandala compass grid) */}
      <g id="Circle_5">
        <circle cx="45" cy="185" r="35" fill="#192A46" />
        <circle cx="45" cy="185" r="28" stroke="#F8F6F0" strokeWidth="0.8" opacity="0.5" />
        <circle cx="45" cy="185" r="18" stroke="#F8F6F0" strokeWidth="0.8" opacity="0.4" />
        <line x1="45" y1="150" x2="45" y2="220" stroke="#F8F6F0" strokeWidth="0.8" opacity="0.5" />
        <line x1="10" y1="185" x2="80" y2="185" stroke="#F8F6F0" strokeWidth="0.8" opacity="0.5" />
        {/* Star grid */}
        <path d="M45 157C49 171 59 181 45 185C31 181 41 171 45 157Z" stroke="#F8F6F0" strokeWidth="0.6" opacity="0.4" />
        <path d="M45 213C49 199 59 189 45 185C31 189 41 199 45 213Z" stroke="#F8F6F0" strokeWidth="0.6" opacity="0.4" />
      </g>

      {/* Circle 6: Row 3, Col 2 (Rust Red with Y-Shape segment and center-dot) */}
      <g id="Circle_6">
        <circle cx="115" cy="185" r="35" fill="#B3503E" />
        {/* Y shape splits the circle in 3 parts: angles 90 (downwards), 210, 330 */}
        {/* Down line */}
        <line x1="115" y1="185" x2="115" y2="220" stroke="#F8F6F0" strokeWidth="1.2" opacity="0.6" />
        {/* Left top line */}
        <line x1="115" y1="185" x2="84.7" y2="167.5" stroke="#F8F6F0" strokeWidth="1.2" opacity="0.6" />
        {/* Right top line */}
        <line x1="115" y1="185" x2="145.3" y2="167.5" stroke="#F8F6F0" strokeWidth="1.2" opacity="0.6" />
        {/* Dots inside */}
        <circle cx="115" cy="205" r="3.5" fill="#F8F6F0" />
      </g>
    </svg>
  );
}

export function SilkRouteLogo({
  className = "h-14 w-10",
  showText = true,
  textColor = "light",
  variant = "horizontal",
}: LogoProps) {
  const textColorClass =
    textColor === "light"
      ? "text-[#F8F6F0]"
      : textColor === "gold"
      ? "text-[#D4AF37]"
      : "text-[#111111]";

  if (variant === "vertical") {
    return (
      <div className="flex flex-col items-center text-center">
        <SilkRouteIcon className={`${className} mb-4 transition-transform duration-500 hover:scale-105`} />
        {showText && (
          <div className="flex flex-col items-center">
            <h1
              className={`font-space font-bold tracking-[0.18em] text-2xl lg:text-3xl ${textColorClass}`}
            >
              SILK ROUTE
            </h1>
            <h2
              className="font-sans font-light tracking-[0.45em] text-[10px] uppercase text-gold-400 mt-1"
            >
              DINER
            </h2>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="flex items-center gap-4">
      <SilkRouteIcon className={`${className} transition-all duration-300 hover:rotate-3`} />
      {showText && (
        <div className="flex flex-col justify-center">
          <span
            className={`font-space font-bold tracking-[0.16em] text-lg lg:text-xl leading-none ${textColorClass}`}
          >
            SILK ROUTE
          </span>
          <span
            className="font-sans font-medium tracking-[0.4em] text-[8px] uppercase text-gold-400 mt-1.5 leading-none"
          >
            DINER
          </span>
        </div>
      )}
    </div>
  );
}
