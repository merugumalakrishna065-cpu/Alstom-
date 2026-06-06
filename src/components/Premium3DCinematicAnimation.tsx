import React from 'react';

const Wheel: React.FC<{ cx: number }> = ({ cx }) => (
  <g className="wheel" transform={`translate(${cx} 104)`}>
    <circle r="13" fill="#1f2937" />
    <circle r="8.2" fill="#e2eaf2" />
    <circle r="3.2" fill="#8aa4bb" />
    <g className="rim-spin">
      <circle r="6.4" fill="none" stroke="#ffffff" strokeWidth="1.4" opacity="0.72" />
      <path d="M0 -6.2 V-2.2 M5.4 3.1 L1.9 1.1 M-5.4 3.1 L-1.9 1.1" stroke="#7d96ac" strokeWidth="1.7" strokeLinecap="round" />
    </g>
  </g>
);

const Car: React.FC<{
  className: string;
  color?: string;
  shared?: boolean;
  glowSeats?: boolean;
}> = ({ className, color = '#0d59d6', shared = false, glowSeats = true }) => (
  <g className={className}>
    <ellipse cx="94" cy="95" rx={shared ? 74 : 58} ry="8" fill="#0f2744" opacity="0.12" />
    <path
      d={
        shared
          ? 'M24 72 C28 55 43 48 64 48 L122 48 C142 48 156 56 164 72 L179 76 C188 79 192 85 192 94 L192 104 L20 104 L20 90 C20 82 21 76 24 72 Z'
          : 'M36 72 C40 57 54 51 72 51 L108 51 C124 51 137 58 144 72 L156 76 C164 79 168 85 168 93 L168 104 L32 104 L32 90 C32 82 33 76 36 72 Z'
      }
      fill={color}
    />
    <path
      d={
        shared
          ? 'M62 54 L78 38 L124 38 C138 38 148 46 154 60 L126 60 L121 54 Z'
          : 'M70 55 L84 41 L111 41 C124 41 133 48 138 60 L113 60 L108 55 Z'
      }
      fill="#e3f5ff"
      stroke="#9dc2da"
      strokeWidth="1.5"
    />
    <line x1={shared ? 104 : 104} y1={shared ? 40 : 43} x2={shared ? 104 : 104} y2="61" stroke="#9dc2da" strokeWidth="1.5" />

    {glowSeats && (
      <g className="seat-glow">
        <circle cx={shared ? 104 : 104} cy={shared ? 54 : 55} r="5.4" fill="#43d39c" />
        <circle cx={shared ? 130 : 128} cy={shared ? 55 : 58} r="5" fill="#43d39c" opacity="0.82" />
      </g>
    )}

    <g className="employee employee-driver">
      <circle cx="78" cy="54" r="7" fill="#efb58d" />
      <path d="M71 52 C73 46 83 46 85 52" fill="#26364b" />
      <rect x="71" y="60" width="14" height="10" rx="4" fill="#123e8a" />
      <path d="M90 62 C94 58 100 59 103 64" fill="none" stroke="#203247" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="103" cy="64" r="4.6" fill="none" stroke="#203247" strokeWidth="2" />
    </g>

    {shared && (
      <>
        <g className="employee employee-passenger">
          <circle cx="104" cy="54" r="7" fill="#f3c19b" />
          <path d="M97 52 C99 46 109 46 111 52" fill="#32465f" />
          <rect x="97" y="60" width="14" height="10" rx="4" fill="#1f7a5f" />
        </g>
        <g className="employee employee-passenger">
          <circle cx="131" cy="54" r="7" fill="#eeb08b" />
          <path d="M124 52 C126 46 136 46 138 52" fill="#1f2937" />
          <rect x="124" y="60" width="14" height="10" rx="4" fill="#0d59d6" />
        </g>
        <g className="employee employee-passenger">
          <circle cx="52" cy="56" r="7" fill="#e9ad88" />
          <path d="M45 54 C47 48 57 48 59 54" fill="#4b3554" />
          <rect x="45" y="62" width="14" height="10" rx="4" fill="#ffaa00" />
        </g>
      </>
    )}

    <rect x={shared ? 52 : 50} y="79" width={shared ? 108 : 76} height="2" rx="1" fill="#ffffff" opacity="0.36" />
    <Wheel cx={shared ? 58 : 58} />
    <Wheel cx={shared ? 156 : 144} />
  </g>
);

interface Premium3DCinematicAnimationProps {
  showSlogans?: boolean;
}

export const Premium3DCinematicAnimation: React.FC<Premium3DCinematicAnimationProps> = ({ showSlogans = true }) => {
  return (
    <div className="login-vector-animation" aria-label="Animated employee ride sharing story">
      <svg viewBox="0 0 760 520" role="img">
        <defs>
          <linearGradient id="loginSky" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#f8fbff" />
            <stop offset="100%" stopColor="#eef8f4" />
          </linearGradient>
          <linearGradient id="roadGradient" x1="0" x2="1">
            <stop offset="0%" stopColor="#d9e7f3" />
            <stop offset="100%" stopColor="#dcefe6" />
          </linearGradient>
          <filter id="cardShadow" x="-20%" y="-30%" width="140%" height="170%">
            <feDropShadow dx="0" dy="16" stdDeviation="18" floodColor="#0d59d6" floodOpacity="0.13" />
          </filter>
        </defs>

        {showSlogans && <rect width="760" height="520" rx="28" fill="url(#loginSky)" />}

        {showSlogans && (
          <g className="background-grid" opacity="0.24">
            <path d="M88 218 H672 M88 276 H672 M88 334 H672" />
            <path d="M128 196 V386 M232 196 V386 M336 196 V386 M440 196 V386 M544 196 V386 M648 196 V386" />
          </g>
        )}

        <g className="road-band">
          <rect x="60" y="354" width="640" height="34" rx="17" fill="url(#roadGradient)" />
          <path className="road-dash" d="M98 371 H168 M232 371 H302 M366 371 H436 M500 371 H570 M634 371 H698" />
        </g>

        <g className="road-actors">
          <g className="solo-car car-one">
            <Car className="car-art" glowSeats={false} />
          </g>
          <g className="solo-car car-two">
            <Car className="car-art" color="#e30613" glowSeats={false} />
          </g>
          <g className="solo-car car-three">
            <Car className="car-art" color="#ffaa00" glowSeats={false} />
          </g>

          <g className="shared-car-wrap">
            <Car className="shared-car" shared glowSeats={false} />
            <g className="chat-bubbles">
              <rect x="88" y="24" width="31" height="16" rx="8" fill="#ffffff" />
              <rect x="126" y="12" width="36" height="17" rx="8.5" fill="#ffffff" />
              <circle cx="98" cy="32" r="2" fill="#28b97a" />
              <circle cx="108" cy="32" r="2" fill="#28b97a" />
              <circle cx="138" cy="20" r="2" fill="#0d59d6" />
              <circle cx="148" cy="20" r="2" fill="#0d59d6" />
            </g>
          </g>

        </g>
      </svg>

      {showSlogans && (
        <div className="quote-card-container">
          <div className="quote-text quote-one">
            <span>🚘 Empty seats. Untapped potential.</span>
          </div>
          <div className="quote-text quote-two">
            <span>🌱 Shared rides. Shared benefits.</span>
          </div>
        </div>
      )}

      <style>{`
        .login-vector-animation {
          width: 100%;
          height: 100%;
          min-height: 300px;
          position: relative;
          overflow: hidden;
          background: transparent;
          color: #002d62;
        }

        .login-vector-animation svg {
          width: 100%;
          height: 100%;
          display: block;
        }

        .background-grid path {
          fill: none;
          stroke: #c5d8e8;
          stroke-width: 1;
        }

        .road-actors {
          transform: translateY(249px);
        }

        .solo-car,
        .shared-car-wrap,
        .destination-sign,
        .chat-bubbles,
        .welcome-copy {
          transform-box: fill-box;
          transform-origin: center;
        }

        .solo-car {
          filter: drop-shadow(0 12px 18px rgba(13, 89, 214, 0.1));
        }

        .car-one {
          animation: carOnePath 12s ease-in-out infinite;
        }

        .car-two {
          animation: carTwoPath 12s ease-in-out infinite;
        }

        .car-three {
          animation: carThreePath 12s ease-in-out infinite;
        }

        .shared-car-wrap {
          opacity: 0;
          animation: sharedCarPath 12s ease-in-out infinite;
          filter: drop-shadow(0 16px 22px rgba(13, 89, 214, 0.15));
        }

        .seat-glow {
          opacity: 0;
          animation: seatGlow 12s ease-in-out infinite;
          filter: drop-shadow(0 0 9px rgba(40, 185, 122, 0.72));
        }

        .destination-sign {
          opacity: 0;
          animation: destinationAppear 12s ease-in-out infinite;
        }

        .chat-bubbles {
          opacity: 0;
          animation: chatPop 12s ease-in-out infinite;
        }

        .welcome-copy {
          opacity: 0;
          animation: welcomeFade 12s ease-in-out infinite;
        }

        .welcome-primary,
        .welcome-secondary {
          fill: #002d62;
          font-family: var(--font-poppins, Inter, sans-serif);
          letter-spacing: 0;
        }

        .welcome-primary {
          font-size: 26px;
          font-weight: 850;
        }

        .welcome-secondary {
          font-size: 18px;
          font-weight: 750;
          fill: #0d59d6;
        }

        .employee {
          animation: employeeBob 1.9s ease-in-out infinite;
        }

        .rim-spin {
          transform-box: fill-box;
          transform-origin: center;
          animation: wheelSpin 0.82s linear infinite;
        }

        .road-dash {
          fill: none;
          stroke: #ffffff;
          stroke-width: 4;
          stroke-linecap: round;
          stroke-dasharray: 40 24;
          animation: roadMove 1.05s linear infinite;
        }

        .quote-card-container {
          position: absolute;
          left: 50%;
          bottom: clamp(26px, 6%, 42px);
          width: min(85%, 520px);
          height: 68px;
          border-radius: 16px;
          border: 1px solid rgba(13, 89, 214, 0.15);
          background: rgba(255, 255, 255, 0.92);
          box-shadow: 0 20px 48px rgba(13, 89, 214, 0.15);
          backdrop-filter: blur(16px);
          transform: translateX(-50%);
          pointer-events: none;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .quote-text {
          position: absolute;
          width: 90%;
          text-align: center;
          color: #002d62;
          font-family: var(--font-poppins, Inter, sans-serif);
          font-weight: 600;
          font-size: 0.95rem;
          line-height: 1.4;
        }

        .quote-text strong {
          font-weight: 800;
          color: #0d59d6;
        }

        .quote-one {
          animation: quoteOneScroll 12s ease-in-out infinite;
        }

        .quote-two {
          animation: quoteTwoScroll 12s ease-in-out infinite;
        }

        @keyframes carOnePath {
          0% { opacity: 0; transform: translateX(-150px); }
          8% { opacity: 1; transform: translateX(-80px); }
          35% { opacity: 1; transform: translateX(96px); }
          46% { opacity: 1; transform: translateX(130px); }
          52% { opacity: 0; transform: translateX(148px) scale(0.98); }
          100% { opacity: 0; transform: translateX(148px) scale(0.98); }
        }

        @keyframes carTwoPath {
          0% { opacity: 0; transform: translateX(26px); }
          8% { opacity: 1; transform: translateX(82px); }
          35% { opacity: 1; transform: translateX(198px); }
          46% { opacity: 1; transform: translateX(136px); }
          52% { opacity: 0; transform: translateX(148px) scale(0.98); }
          100% { opacity: 0; transform: translateX(148px) scale(0.98); }
        }

        @keyframes carThreePath {
          0% { opacity: 0; transform: translateX(206px); }
          8% { opacity: 1; transform: translateX(254px); }
          35% { opacity: 1; transform: translateX(338px); }
          46% { opacity: 1; transform: translateX(142px); }
          52% { opacity: 0; transform: translateX(148px) scale(0.98); }
          100% { opacity: 0; transform: translateX(148px) scale(0.98); }
        }

        @keyframes sharedCarPath {
          0%, 45% { opacity: 0; transform: translateX(148px) scale(0.96); }
          52% { opacity: 1; transform: translateX(148px) scale(1); }
          84% { opacity: 1; transform: translateX(304px) scale(1); }
          93% { opacity: 0.9; transform: translateX(392px) scale(1); }
          100% { opacity: 0; transform: translateX(430px) scale(0.98); }
        }

        @keyframes seatGlow {
          0%, 12% { opacity: 0; }
          18%, 34% { opacity: 1; }
          43%, 100% { opacity: 0; }
        }

        @keyframes destinationAppear {
          0%, 67% { opacity: 0; transform: translateY(8px); }
          74%, 94% { opacity: 1; transform: translateY(0); }
          100% { opacity: 0; transform: translateY(-4px); }
        }

        @keyframes chatPop {
          0%, 78% { opacity: 0; transform: translateY(8px) scale(0.94); }
          84%, 94% { opacity: 1; transform: translateY(0) scale(1); }
          100% { opacity: 0; transform: translateY(-4px) scale(0.98); }
        }

        @keyframes welcomeFade {
          0%, 88% { opacity: 0; transform: translateY(8px); }
          93%, 98% { opacity: 1; transform: translateY(0); }
          100% { opacity: 0; transform: translateY(-6px); }
        }

        @keyframes employeeBob {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-1.5px); }
        }

        @keyframes wheelSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes roadMove {
          to { stroke-dashoffset: -64; }
        }

        @keyframes quoteOneScroll {
          0%, 42% {
            opacity: 1;
            transform: translateY(0);
          }
          48%, 94% {
            opacity: 0;
            transform: translateY(-24px);
          }
          95%, 100% {
            opacity: 0;
            transform: translateY(24px);
          }
        }

        @keyframes quoteTwoScroll {
          0%, 46% {
            opacity: 0;
            transform: translateY(24px);
          }
          52%, 92% {
            opacity: 1;
            transform: translateY(0);
          }
          96%, 100% {
            opacity: 0;
            transform: translateY(-24px);
          }
        }

        @media (max-width: 1024px) {
          .login-vector-animation {
            min-height: 100vh;
          }
        }

        @media (max-width: 640px) {
          .quote-card-container {
            bottom: 30px;
            width: min(92%, 340px);
            height: 80px;
          }
          .quote-text {
            font-size: 0.85rem;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .login-vector-animation *,
          .login-vector-animation *::before,
          .login-vector-animation *::after {
            animation-duration: 0.001ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.001ms !important;
          }

          .shared-car-wrap,
          .chat-bubbles {
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
};

export default Premium3DCinematicAnimation;
