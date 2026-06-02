import React from 'react';

interface LogoProps {
  className?: string;
  variant?: 'full' | 'iconOnly' | 'horizontal';
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'custom';
  darkMode?: boolean;
  style?: React.CSSProperties;
  h2Style?: React.CSSProperties;
  svgStyle?: React.CSSProperties;
  showTagline?: boolean;
}

export default function Logo({
  className = '',
  variant = 'full',
  size = 'md',
  darkMode = true,
  style,
  h2Style,
  svgStyle,
  showTagline = true
}: LogoProps) {
  // Size mapping for sizing containers
  const sizeClasses = {
    sm: variant === 'iconOnly' ? 'w-8 h-8' : 'w-full h-auto max-w-[12rem]',
    md: variant === 'iconOnly' ? 'w-11 h-11' : 'w-full h-auto max-w-[18rem]',
    lg: variant === 'iconOnly' ? 'w-16 h-16' : 'w-full h-auto max-w-[24rem]',
    xl: variant === 'iconOnly' ? 'w-24 h-24' : 'w-full h-auto max-w-[28rem]',
    custom: ''
  };

  const selectedSize = sizeClasses[size];

  // Letters of vertical "LIBRARY"
  const libraryLetters = ['L', 'I', 'B', 'R', 'A', 'R', 'Y'];

  // COLORS DETERMINATION
  // For iconOnly:
  // If darkMode is true: Use white pages/fanning lines, dark spine, brand teal details
  // If darkMode is false: Use brand teal pages/fanning lines, white/light spine, white details
  const pageFill = darkMode ? '#FFFFFF' : '#0A5D78';
  const fanStroke = darkMode ? '#FFFFFF' : '#0A5D78';
  const spineFill = darkMode ? '#151922' : '#FFFFFF';
  const spineStripeStroke = darkMode ? '#FFFFFF' : '#0A5D78';
  const spineColumnFill = darkMode ? '#0A5D78' : '#137A9C';
  const spineTextFill = '#FFFFFF';
  const detailsFill = darkMode ? '#0A5D78' : '#FFFFFF';

  if (variant === 'iconOnly') {
    return (
      <svg
        viewBox="0 0 500 350"
        className={`${selectedSize} ${className}`}
        aria-label="BookWorm Logo Book"
      >
        <g>
          {/* Top arching / fanning pages (4 curves on each side) */}
          <path
            d="M 110, 75 C 150, 50 210, 68 245, 105"
            fill="none"
            stroke={fanStroke}
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M 130, 60 C 170, 38 220, 58 245, 100"
            fill="none"
            stroke={fanStroke}
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M 155, 48 C 190, 28 230, 48 245, 95"
            fill="none"
            stroke={fanStroke}
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M 185, 40 C 210, 22 238, 40 245, 90"
            fill="none"
            stroke={fanStroke}
            strokeWidth="4"
            strokeLinecap="round"
          />

          <path
            d="M 390, 75 C 350, 50 290, 68 255, 105"
            fill="none"
            stroke={fanStroke}
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M 370, 60 C 330, 38 280, 58 255, 100"
            fill="none"
            stroke={fanStroke}
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M 345, 48 C 310, 28 270, 48 255, 95"
            fill="none"
            stroke={fanStroke}
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M 315, 40 C 290, 22 262, 40 255, 90"
            fill="none"
            stroke={fanStroke}
            strokeWidth="4"
            strokeLinecap="round"
          />

          {/* Main opened pages with realistic beautiful contour */}
          {/* Left page */}
          <path
            d="M 100,100 C 140,82 201,95 241,115 L 241,275 C 201,255 140,242 100,260 Z"
            fill={pageFill}
          />
          {/* Right page */}
          <path
            d="M 259,115 C 299,95 360,82 400,100 L 400,260 C 360,242 299,255 259,275 Z"
            fill={pageFill}
          />

          {/* Spine background cover plate matching standard frame background */}
          <rect x="241" y="115" width="18" height="160" fill={spineFill} />

          {/* Spine horizontal edge white/teal bands */}
          {/* Top four bands */}
          <line x1="241" y1="119" x2="259" y2="119" stroke={spineStripeStroke} strokeWidth="2.5" />
          <line x1="241" y1="124" x2="259" y2="124" stroke={spineStripeStroke} strokeWidth="2.5" />
          <line x1="241" y1="129" x2="259" y2="129" stroke={spineStripeStroke} strokeWidth="2.5" />

          {/* Bottom four bands */}
          <line x1="241" y1="261" x2="259" y2="261" stroke={spineStripeStroke} strokeWidth="2.5" />
          <line x1="241" y1="266" x2="259" y2="266" stroke={spineStripeStroke} strokeWidth="2.5" />
          <line x1="241" y1="271" x2="259" y2="271" stroke={spineStripeStroke} strokeWidth="2.5" />

          {/* Spine core visual vertical blue column */}
          <rect x="243" y="134" width="14" height="122" fill={spineColumnFill} />

          {/* Vertical "LIBRARY" text on central column */}
          {libraryLetters.map((letter, idx) => (
            <text
              key={idx}
              x="250"
              y={153 + idx * 14.5}
              textAnchor="middle"
              fill={spineTextFill}
              className="font-sans font-black tracking-widest text-[12px]"
            >
              {letter}
            </text>
          ))}

          {/* Bottom cover V wedge joining visual cutout */}
          <path
            d="M 241,275 L 250,268 L 259,275 L 259,282 L 250,274 L 241,282 Z"
            fill={pageFill}
          />

          {/* "Bw" Script on Left Open Page */}
          <text
            x="170"
            y="195"
            textAnchor="middle"
            fill={detailsFill}
            className="font-handwriting font-bold"
            style={{ fontSize: '94px', fontFamily: "'Caveat', cursive" }}
          >
            Bw
          </text>

          {/* Slanted Windows Pane on Right Open Page in perfect perspective */}
          {/* Top-Left Pane */}
          <path
            d="M 295,148 L 322,140 L 322,178 L 295,188 Z"
            fill={detailsFill}
          />
          {/* Top-Right Pane */}
          <path
            d="M 328,138 L 355,131 L 355,169 L 328,176 Z"
            fill={detailsFill}
          />
          {/* Bottom-Left Pane */}
          <path
            d="M 295,196 L 322,186 L 322,224 L 295,236 Z"
            fill={detailsFill}
          />
          {/* Bottom-Right Pane */}
          <path
            d="M 328,184 L 355,177 L 355,215 L 328,222 Z"
            fill={detailsFill}
          />
        </g>
      </svg>
    );
  }

  // DEFAULT / FULL VARIANT (Exact pixel replica of user's provided logo with text branding)
  return (
    <div 
      className={`flex flex-col items-center justify-center p-8 bg-[#0A5D78] rounded-3xl ${className}`}
      style={style}
    >
      {/* Centered book emblem in light colors representing the white logo on teal background */}
      <svg
        viewBox="0 0 500 350"
        className={`${selectedSize}`}
        style={svgStyle}
        aria-label="BookWorm Logo Book Badge"
      >
        <g>
          {/* Top arching / fanning pages (4 white curves on each side) */}
          <path
            d="M 110, 75 C 150, 50 210, 68 245, 105"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M 130, 60 C 170, 38 220, 58 245, 100"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M 155, 48 C 190, 28 230, 48 245, 95"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M 185, 40 C 210, 22 238, 40 245, 90"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="4"
            strokeLinecap="round"
          />

          <path
            d="M 390, 75 C 350, 50 290, 68 255, 105"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M 370, 60 C 330, 38 280, 58 255, 100"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M 345, 48 C 310, 28 270, 48 255, 95"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M 315, 40 C 290, 22 262, 40 255, 90"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="4"
            strokeLinecap="round"
          />

          {/* Main opened pages inside solid white book canvas */}
          {/* Left page */}
          <path
            d="M 100,100 C 140,82 201,95 241,115 L 241,275 C 201,255 140,242 100,260 Z"
            fill="#FFFFFF"
          />
          {/* Right page */}
          <path
            d="M 259,115 C 299,95 360,82 400,100 L 400,260 C 360,242 299,255 259,275 Z"
            fill="#FFFFFF"
          />

          {/* Spine divider column (matched to the deep teal #0A5D78) */}
          <rect x="241" y="115" width="18" height="160" fill="#0A5D78" />

          {/* Spine horizontal white bands */}
          {/* Top three bands */}
          <line x1="241" y1="119" x2="259" y2="119" stroke="#FFFFFF" strokeWidth="2.5" />
          <line x1="241" y1="124" x2="259" y2="124" stroke="#FFFFFF" strokeWidth="2.5" />
          <line x1="241" y1="129" x2="259" y2="129" stroke="#FFFFFF" strokeWidth="2.5" />

          {/* Bottom three bands */}
          <line x1="241" y1="261" x2="259" y2="261" stroke="#FFFFFF" strokeWidth="2.5" />
          <line x1="241" y1="266" x2="259" y2="266" stroke="#FFFFFF" strokeWidth="2.5" />
          <line x1="241" y1="271" x2="259" y2="271" stroke="#FFFFFF" strokeWidth="2.5" />

          {/* Spine inner column filled with deep teal */}
          <rect x="243" y="134" width="14" height="122" fill="#0A5D78" />

          {/* Vertical "LIBRARY" text inside the spine column */}
          {libraryLetters.map((letter, idx) => (
            <text
              key={idx}
              x="250"
              y={153 + idx * 14.5}
              textAnchor="middle"
              fill="#FFFFFF"
              className="font-sans font-black tracking-widest text-[12px]"
            >
              {letter}
            </text>
          ))}

          {/* Bottom cover V wedge joining visual cutout */}
          <path
            d="M 241,275 L 250,268 L 259,275 L 259,282 L 250,274 L 241,282 Z"
            fill="#FFFFFF"
          />

          {/* "Bw" Script on Left Open Page in matching background teal */}
          <text
            x="170"
            y="195"
            textAnchor="middle"
            fill="#0A5D78"
            className="font-handwriting font-bold"
            style={{ fontSize: '94px', fontFamily: "'Caveat', cursive" }}
          >
            Bw
          </text>

          {/* Slanted Windows Pane on Right Open Page in beautiful coordinate perspective */}
          {/* Top-Left Pane */}
          <path
            d="M 295,148 L 322,140 L 322,178 L 295,188 Z"
            fill="#0A5D78"
          />
          {/* Top-Right Pane */}
          <path
            d="M 328,138 L 355,131 L 355,169 L 328,176 Z"
            fill="#0A5D78"
          />
          {/* Bottom-Left Pane */}
          <path
            d="M 295,196 L 322,186 L 322,224 L 295,236 Z"
            fill="#0A5D78"
          />
          {/* Bottom-Right Pane */}
          <path
            d="M 328,184 L 355,177 L 355,215 L 328,222 Z"
            fill="#0A5D78"
          />
        </g>
      </svg>

      {/* Brand Text below book */}
      <h2 
        className="text-white font-sans font-black text-2xl sm:text-3xl tracking-widest uppercase mt-4 mb-1"
        style={h2Style}
      >
        BOOK WORM
      </h2>
      
      {/* Brand Tagline */}
      {showTagline && (
        <p className="text-white/80 font-serif italic text-xs sm:text-sm tracking-wide">
          where curiosity meets knowledge
        </p>
      )}
    </div>
  );
}
