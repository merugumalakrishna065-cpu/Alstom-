import React from 'react';

interface ThreeRouteVisualizerProps {
  routeType: 'direct' | 'optimized';
  trafficCondition: 'clear' | 'moderate' | 'heavy';
  pickupName: string;
  dropName: string;
}

export const ThreeRouteVisualizer: React.FC<ThreeRouteVisualizerProps> = ({
  routeType,
  trafficCondition,
  pickupName,
  dropName,
}) => {
  // Define vector coordinates for the responsive SVG viewport (0 0 500 300)
  // Pickup (bottom-left): (60, 240)
  // Destination (top-right): (440, 60)
  const pathD = routeType === 'direct'
    ? "M 60 240 L 250 150 L 440 60"
    : "M 60 240 L 100 110 L 250 80 L 370 75 L 440 60";

  // Determine path colors based on routing and traffic conditions
  let roadColor = '#0D59D6'; // Alstom Blue by default
  let speedText = '48km/h';
  let badgeColor = 'rgba(13, 89, 214, 0.95)';

  if (routeType === 'direct') {
    if (trafficCondition === 'heavy') {
      roadColor = '#FF8800'; // Warning Orange instead of pure red for clean look
      speedText = '18km/h';
      badgeColor = 'rgba(255, 136, 0, 0.95)';
    } else {
      roadColor = '#8093A8'; // Muted Slate
      speedText = '25km/h';
      badgeColor = 'rgba(128, 147, 168, 0.95)';
    }
  }

  return (
    <div className="glass-card" style={{ padding: '16px', position: 'relative', width: '100%' }}>
      {/* Styles for inline animations */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes flowDash {
          to { stroke-dashoffset: -20; }
        }
        .animated-dash {
          stroke-dasharray: 6, 4;
          animation: flowDash 1s linear infinite;
        }
        @keyframes driveCar {
          from { offset-distance: 0%; }
          to { offset-distance: 100%; }
        }
        .animated-car-group {
          animation: driveCar ${routeType === 'direct' ? '12s' : '7s'} linear infinite;
        }
      `}} />

      <div style={{ 
        width: '100%', 
        height: '300px', 
        borderRadius: '12px',
        overflow: 'hidden',
        background: '#EBF1FF', // Soft, clean warm map background
        border: '1px solid var(--border-glass)',
        position: 'relative'
      }}>
        <svg 
          viewBox="0 0 500 300" 
          width="100%" 
          height="100%" 
          style={{ display: 'block' }}
        >
          <defs>
            {/* Glow effect filter */}
            <filter id="glowFilter" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
            
            {/* Congestion Zone Radial Gradients */}
            <radialGradient id="congestGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FF4444" stopOpacity="0.25" />
              <stop offset="70%" stopColor="#FF4444" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#FF4444" stopOpacity="0" />
            </radialGradient>
            
            <radialGradient id="congestMuted" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FF8888" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#FF8888" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* 1. Water Feature (River) */}
          <path 
            d="M -20 260 C 120 240, 180 220, 300 130 C 420 40, 460 50, 520 30" 
            fill="none" 
            stroke="#D3E5FF" 
            strokeWidth="32" 
            strokeLinecap="round" 
            opacity="0.75" 
          />

          {/* 2. Parks */}
          {/* Park Left-Top */}
          <rect x="50" y="25" width="110" height="55" rx="16" fill="#E2F5E5" />
          {/* Park Bottom-Right */}
          <circle cx="390" cy="215" r="42" fill="#E2F5E5" />

          {/* 3. Background Road Grid (Double-line crisp styling) */}
          <g opacity="0.85">
            {/* Horizontal Secondary Roads */}
            <path d="M 0 100 L 500 100 M 0 190 L 500 190" fill="none" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
            <path d="M 0 100 L 500 100 M 0 190 L 500 190" fill="none" stroke="#DCE5F0" strokeWidth="2" strokeLinecap="round" />
            
            {/* Vertical Secondary Roads */}
            <path d="M 160 0 L 160 300 M 340 0 L 340 300" fill="none" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
            <path d="M 160 0 L 160 300 M 340 0 L 340 300" fill="none" stroke="#DCE5F0" strokeWidth="2" strokeLinecap="round" />
          </g>

          {/* 4. Congestion/Warning Zone at Central Gachibowli Junction */}
          {routeType === 'direct' ? (
            <g>
              <circle cx="250" cy="145" r="50" fill="url(#congestGlow)" />
              <circle cx="250" cy="145" r="32" fill="none" stroke="#FF4444" strokeWidth="1.5" strokeDasharray="3,3" />
              
              {/* Traffic Bottleneck Banner */}
              <g transform="translate(250, 145)">
                <rect x="-60" y="-12" width="120" height="24" rx="12" fill={badgeColor} stroke="#FFFFFF" strokeWidth="1" style={{ filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.1))' }} />
                <text x="0" y="4" fill="#FFFFFF" fontSize="9" fontWeight="700" textAnchor="middle" fontFamily="var(--font-poppins)">
                  ⚠️ Congestion Zone
                </text>
              </g>
            </g>
          ) : (
            <g>
              {/* Show muted warning grid area representing bypassed bottleneck */}
              <circle cx="250" cy="145" r="50" fill="url(#congestMuted)" />
              <circle cx="250" cy="145" r="32" fill="none" stroke="#FF8888" strokeWidth="1.5" strokeDasharray="3,3" opacity="0.4" />
              
              {/* Bypass Success Banner */}
              <g transform="translate(250, 70)">
                <rect x="-65" y="-12" width="130" height="24" rx="12" fill="var(--primary)" stroke="#FFFFFF" strokeWidth="1" style={{ filter: 'drop-shadow(0 2px 8px rgba(13,89,214,0.2))' }} />
                <text x="0" y="4" fill="#FFFFFF" fontSize="9" fontWeight="700" textAnchor="middle" fontFamily="var(--font-poppins)">
                  🚀 Bypass Active: 48km/h
                </text>
              </g>
            </g>
          )}

          {/* 5. Main Commute Route Path */}
          <g>
            {/* Glowing underlay track */}
            <path 
              d={pathD} 
              fill="none" 
              stroke={roadColor} 
              strokeWidth="7" 
              strokeLinecap="round" 
              opacity="0.3" 
              filter="url(#glowFilter)" 
            />
            {/* Solid road layer */}
            <path 
              d={pathD} 
              fill="none" 
              stroke={roadColor} 
              strokeWidth="4" 
              strokeLinecap="round" 
            />
            {/* Animated white flow dash line */}
            <path 
              d={pathD} 
              fill="none" 
              stroke="#FFFFFF" 
              strokeWidth="1.5" 
              strokeLinecap="round" 
              className="animated-dash" 
            />
          </g>

          {/* 6. Pulsing Nodes (Pickup / Drop-off) */}
          {/* Start Point (Pickup) */}
          <g transform="translate(60, 240)">
            <circle cx="0" cy="0" r="6" fill="#00D084" opacity="0.5">
              <animate attributeName="r" values="6;22;6" dur="2.5s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.5;0;0.5" dur="2.5s" repeatCount="indefinite" />
            </circle>
            <circle cx="0" cy="0" r="4" fill="#00D084" stroke="#FFFFFF" strokeWidth="1.5" />
            <g transform="translate(0, -18)">
              <rect x="-26" y="-8" width="52" height="16" rx="4" fill="#FFFFFF" stroke="#00D084" strokeWidth="1" style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.05))' }} />
              <text x="0" y="3" fill="#00D084" fontSize="8.5" fontWeight="700" textAnchor="middle" fontFamily="var(--font-inter)">
                📍 Start
              </text>
            </g>
          </g>

          {/* End Point (Alstom HQ) */}
          <g transform="translate(440, 60)">
            <circle cx="0" cy="0" r="8" fill="#0D59D6" opacity="0.5">
              <animate attributeName="r" values="8;25;8" dur="2.5s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.5;0;0.5" dur="2.5s" repeatCount="indefinite" />
            </circle>
            <circle cx="0" cy="0" r="5" fill="#0D59D6" stroke="#FFFFFF" strokeWidth="1.5" />
            <g transform="translate(0, -20)">
              <rect x="-35" y="-8" width="70" height="16" rx="4" fill="#FFFFFF" stroke="#0D59D6" strokeWidth="1" style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.05))' }} />
              <text x="0" y="3" fill="#0D59D6" fontSize="8.5" fontWeight="700" textAnchor="middle" fontFamily="var(--font-inter)">
                🏢 Alstom HQ
              </text>
            </g>
          </g>

          {/* 7. The Animated Car Pod */}
          <g 
            className="animated-car-group"
            style={{ 
              offsetPath: `path("${pathD}")`, 
              offsetRotate: 'auto',
              transformBox: 'fill-box',
              transformOrigin: 'center'
            }}
          >
            {/* Shadow under car */}
            <rect x="-11" y="-7" width="22" height="14" rx="4.5" fill="#002D62" opacity="0.22" />
            {/* Outer body frame (Alstom Blue) */}
            <rect x="-10" y="-6" width="20" height="12" rx="3.5" fill="#0D59D6" stroke="#FFFFFF" strokeWidth="1.5" />
            {/* Glass roof canopy */}
            <rect x="-2" y="-4" width="7" height="8" rx="1.2" fill="#FFFFFF" opacity="0.9" />
            {/* Headlights (glow yellow/orange) */}
            <circle cx="9.5" cy="-3.5" r="1" fill="#FFAA00" />
            <circle cx="9.5" cy="3.5" r="1" fill="#FFAA00" />
            {/* Rear blue tail lights */}
            <rect x="-10" y="-4.5" width="1.5" height="1.5" rx="0.3" fill="#66AAFF" />
            <rect x="-10" y="3" width="1.5" height="1.5" rx="0.3" fill="#66AAFF" />
          </g>
        </svg>
      </div>

      {/* Floating map controls & metadata */}
      <div style={{
        position: 'absolute',
        top: '24px',
        left: '24px',
        display: 'flex',
        flexDirection: 'column',
        gap: '6px',
        pointerEvents: 'none'
      }}>
        <span className="badge badge-primary" style={{ textTransform: 'none', alignSelf: 'flex-start', color: 'var(--primary-dark)', background: '#FFFFFF', border: '1px solid var(--border-glass)' }}>
          📍 {pickupName}
        </span>
        <span className="badge badge-accent" style={{ textTransform: 'none', alignSelf: 'flex-start', color: '#E30613', background: '#FFFFFF', border: '1px solid rgba(227,6,19,0.15)' }}>
          🏢 {dropName}
        </span>
      </div>

      <div style={{
        position: 'absolute',
        bottom: '24px',
        right: '24px',
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        border: '1px solid var(--border-glass)',
        padding: '8px 16px',
        borderRadius: '8px',
        pointerEvents: 'none',
        display: 'flex',
        flexDirection: 'column',
        gap: '4px',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
        backdropFilter: 'blur(4px)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: roadColor }} />
          <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#000000' }}>
            {routeType === 'direct' ? 'Direct Route (Congested)' : 'Optimized Route (Via Bypass)'}
          </span>
        </div>
        <span style={{ fontSize: '0.65rem', color: 'var(--text-sub)', fontWeight: 600 }}>
          Average speed: {speedText}
        </span>
      </div>
    </div>
  );
};
