import React, { useState, useEffect } from 'react';

interface EmptySeatsAnimationProps {
  variant?: 'hero' | 'compact';
}

export const EmptySeatsAnimation: React.FC<EmptySeatsAnimationProps> = ({ variant = 'hero' }) => {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setStage((prev) => (prev + 1) % 5);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const isCompact = variant === 'compact';

  if (isCompact) {
    return (
      <div className="empty-seats-animation compact">
        <svg viewBox="0 0 400 300" className="compact-svg">
          {/* Single car with empty seats */}
          <defs>
            <linearGradient id="carGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#E30613" />
              <stop offset="100%" stopColor="#B30410" />
            </linearGradient>
            <filter id="glowEffect">
              <feGaussianBlur stdDeviation="3" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Car body */}
          <rect x="80" y="120" width="240" height="100" rx="15" fill="url(#carGradient)" />
          
          {/* Windows */}
          <rect x="100" y="135" width="40" height="35" rx="4" fill="#CFE7FF" />
          <rect x="160" y="135" width="40" height="35" rx="4" fill="#CFE7FF" className="empty-seat glow-seat" />
          <rect x="220" y="135" width="40" height="35" rx="4" fill="#CFE7FF" className="empty-seat glow-seat" />

          {/* Wheels */}
          <circle cx="130" cy="225" r="12" fill="#333" />
          <circle cx="290" cy="225" r="12" fill="#333" />

          {/* Person silhouettes */}
          <circle cx="120" cy="165" r="6" fill="#F8C7A6" />
          <circle cx="180" cy="165" r="6" fill="#F8C7A6" className="pulse-person" />
          <circle cx="240" cy="165" r="6" fill="#F8C7A6" className="pulse-person" />
        </svg>
      </div>
    );
  }

  return (
    <div className="empty-seats-animation hero">
      <svg viewBox="0 0 900 600" className="hero-svg">
        <defs>
          <linearGradient id="carGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E30613" />
            <stop offset="100%" stopColor="#B30410" />
          </linearGradient>
          <linearGradient id="sharedCarGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0D59D6" />
            <stop offset="100%" stopColor="#0A3FA0" />
          </linearGradient>
          <filter id="glowEffect">
            <feGaussianBlur stdDeviation="4" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="softShadow" x="-50%" y="-50%" width="200%" height="200%">
            <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="#0D59D6" floodOpacity="0.2" />
          </filter>
        </defs>

        {/* Background */}
        <rect width="900" height="600" fill="#F5F8FF" />

        {/* Road */}
        <rect x="0" y="380" width="900" height="80" fill="#E8E8E8" />
        <line x1="0" y1="420" x2="900" y2="420" stroke="#FFF" strokeWidth="4" strokeDasharray="40 20" />

        {/* === STAGE 0: Three Separate Cars === */}
        <g className={`stage ${stage === 0 ? 'active' : ''}`}>
          {/* Car 1 */}
          <g className="car car-1" style={{ '--car-offset': '0px' } as any}>
            <rect x="60" y="250" width="140" height="80" rx="12" fill="url(#carGradient)" />
            <rect x="80" y="265" width="35" height="30" rx="3" fill="#CFE7FF" />
            <rect x="125" y="265" width="35" height="30" rx="3" fill="#CFE7FF" className="empty-seat-stage" />
            <circle cx="95" cy="335" r="8" fill="#333" />
            <circle cx="155" cy="335" r="8" fill="#333" />
            <circle cx="100" cy="290" r="5" fill="#F8C7A6" />
            <circle cx="150" cy="290" r="5" fill="#F8C7A6" className="fade-out-person" />
          </g>

          {/* Car 2 */}
          <g className="car car-2" style={{ '--car-offset': '200px' } as any}>
            <rect x="360" y="250" width="140" height="80" rx="12" fill="url(#carGradient)" />
            <rect x="380" y="265" width="35" height="30" rx="3" fill="#CFE7FF" />
            <rect x="425" y="265" width="35" height="30" rx="3" fill="#CFE7FF" className="empty-seat-stage" />
            <circle cx="395" cy="335" r="8" fill="#333" />
            <circle cx="455" cy="335" r="8" fill="#333" />
            <circle cx="400" cy="290" r="5" fill="#F8C7A6" />
            <circle cx="450" cy="290" r="5" fill="#F8C7A6" className="fade-out-person" />
          </g>

          {/* Car 3 */}
          <g className="car car-3" style={{ '--car-offset': '400px' } as any}>
            <rect x="660" y="250" width="140" height="80" rx="12" fill="url(#carGradient)" />
            <rect x="680" y="265" width="35" height="30" rx="3" fill="#CFE7FF" />
            <rect x="725" y="265" width="35" height="30" rx="3" fill="#CFE7FF" className="empty-seat-stage" />
            <circle cx="695" cy="335" r="8" fill="#333" />
            <circle cx="755" cy="335" r="8" fill="#333" />
            <circle cx="700" cy="290" r="5" fill="#F8C7A6" />
            <circle cx="750" cy="290" r="5" fill="#F8C7A6" className="fade-out-person" />
          </g>

          {/* Quote */}
          <text x="450" y="520" textAnchor="middle" className="quote-text">
            "Every empty seat is an opportunity."
          </text>
        </g>

        {/* === STAGE 1: Empty Seats Glow === */}
        <g className={`stage ${stage === 1 ? 'active' : ''}`}>
          {/* Car 1 */}
          <g className="car car-1-glow">
            <rect x="60" y="250" width="140" height="80" rx="12" fill="url(#carGradient)" opacity="0.6" />
            <rect x="80" y="265" width="35" height="30" rx="3" fill="#CFE7FF" opacity="0.5" />
            <rect x="125" y="265" width="35" height="30" rx="3" fill="#00D4FF" className="glow-seat" />
            <circle cx="95" cy="335" r="8" fill="#333" opacity="0.5" />
            <circle cx="155" cy="335" r="8" fill="#333" opacity="0.5" />
            <circle cx="100" cy="290" r="5" fill="#F8C7A6" opacity="0.5" />
          </g>

          {/* Car 2 */}
          <g className="car car-2-glow">
            <rect x="360" y="250" width="140" height="80" rx="12" fill="url(#carGradient)" opacity="0.6" />
            <rect x="380" y="265" width="35" height="30" rx="3" fill="#CFE7FF" opacity="0.5" />
            <rect x="425" y="265" width="35" height="30" rx="3" fill="#00D4FF" className="glow-seat" />
            <circle cx="395" cy="335" r="8" fill="#333" opacity="0.5" />
            <circle cx="455" cy="335" r="8" fill="#333" opacity="0.5" />
            <circle cx="400" cy="290" r="5" fill="#F8C7A6" opacity="0.5" />
          </g>

          {/* Car 3 */}
          <g className="car car-3-glow">
            <rect x="660" y="250" width="140" height="80" rx="12" fill="url(#carGradient)" opacity="0.6" />
            <rect x="680" y="265" width="35" height="30" rx="3" fill="#CFE7FF" opacity="0.5" />
            <rect x="725" y="265" width="35" height="30" rx="3" fill="#00D4FF" className="glow-seat" />
            <circle cx="695" cy="335" r="8" fill="#333" opacity="0.5" />
            <circle cx="755" cy="335" r="8" fill="#333" opacity="0.5" />
            <circle cx="700" cy="290" r="5" fill="#F8C7A6" opacity="0.5" />
          </g>

          <text x="450" y="520" textAnchor="middle" className="quote-text">
            "Why travel alone when seats are waiting?"
          </text>
        </g>

        {/* === STAGE 2: Employees Moving === */}
        <g className={`stage ${stage === 2 ? 'active' : ''}`}>
          {/* Merged car in center */}
          <g className="merged-car-forming">
            <rect x="310" y="250" width="280" height="80" rx="12" fill="url(#sharedCarGradient)" opacity="0.8" />
            
            {/* Seats moving into merged car */}
            <rect x="330" y="265" width="35" height="30" rx="3" fill="#CFE7FF" className="seat-move-in" />
            <rect x="375" y="265" width="35" height="30" rx="3" fill="#CFE7FF" className="seat-move-in-2" />
            <rect x="420" y="265" width="35" height="30" rx="3" fill="#CFE7FF" className="seat-move-in-3" />
            <rect x="465" y="265" width="35" height="30" rx="3" fill="#CFE7FF" className="seat-move-in-4" />
            <rect x="510" y="265" width="35" height="30" rx="3" fill="#CFE7FF" className="seat-move-in-5" />

            {/* Employees */}
            <circle cx="345" cy="290" r="5" fill="#F8C7A6" className="person-move" />
            <circle cx="390" cy="290" r="5" fill="#F8C7A6" className="person-move person-move-2" />
            <circle cx="435" cy="290" r="5" fill="#F8C7A6" className="person-move person-move-3" />
            <circle cx="480" cy="290" r="5" fill="#F8C7A6" className="person-move person-move-4" />
            <circle cx="525" cy="290" r="5" fill="#F8C7A6" className="person-move person-move-5" />

            {/* Wheels */}
            <circle cx="365" cy="335" r="8" fill="#333" />
            <circle cx="545" cy="335" r="8" fill="#333" />
          </g>

          <text x="450" y="520" textAnchor="middle" className="quote-text">
            "Share the ride. Share the journey."
          </text>
        </g>

        {/* === STAGE 3 & 4: Final Shared Car === */}
        <g className={`stage ${stage === 3 || stage === 4 ? 'active' : ''}`} filter="url(#softShadow)">
          <g className="final-shared-car">
            <rect x="275" y="220" width="350" height="110" rx="15" fill="url(#sharedCarGradient)" />
            
            {/* 5 Seats all filled */}
            <rect x="305" y="240" width="40" height="35" rx="4" fill="#CFE7FF" className="final-seat" />
            <rect x="360" y="240" width="40" height="35" rx="4" fill="#CFE7FF" className="final-seat" />
            <rect x="415" y="240" width="40" height="35" rx="4" fill="#CFE7FF" className="final-seat" />
            <rect x="470" y="240" width="40" height="35" rx="4" fill="#CFE7FF" className="final-seat" />
            <rect x="525" y="240" width="40" height="35" rx="4" fill="#CFE7FF" className="final-seat" />

            {/* People in seats */}
            <circle cx="325" cy="280" r="6" fill="#F8C7A6" className="final-person" />
            <circle cx="380" cy="280" r="6" fill="#F8C7A6" className="final-person" />
            <circle cx="435" cy="280" r="6" fill="#F8C7A6" className="final-person" />
            <circle cx="490" cy="280" r="6" fill="#F8C7A6" className="final-person" />
            <circle cx="545" cy="280" r="6" fill="#F8C7A6" className="final-person" />

            {/* Wheels */}
            <circle cx="330" cy="340" r="12" fill="#333" className="final-wheel" />
            <circle cx="570" cy="340" r="12" fill="#333" className="final-wheel" />

            {/* Hearts/Connection indicators */}
            <text x="325" y="320" textAnchor="middle" className="connection-emoji animate-emoji">❤️</text>
            <text x="435" y="320" textAnchor="middle" className="connection-emoji animate-emoji">🤝</text>
            <text x="545" y="320" textAnchor="middle" className="connection-emoji animate-emoji">🌍</text>
          </g>

          <text x="450" y="520" textAnchor="middle" className="quote-text main-quote">
            "Together to work, together for the planet."
          </text>
        </g>
      </svg>
    </div>
  );
};
