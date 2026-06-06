import React from 'react';

interface CommuteStoryVisualProps {
  variant?: 'hero' | 'compact';
}

export const CommuteStoryVisual: React.FC<CommuteStoryVisualProps> = ({ variant = 'hero' }) => {
  const isCompact = variant === 'compact';

  return (
    <div className={`commute-story-visual ${isCompact ? 'compact' : 'hero'}`} aria-label="Animated carpool journey from employee homes to Alstom office">
      <svg viewBox="0 0 720 520" role="img">
        <defs>
          <linearGradient id="storySky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#EAF3FF" />
            <stop offset="68%" stopColor="#F8FBFF" />
            <stop offset="100%" stopColor="#E8F5EF" />
          </linearGradient>
          <linearGradient id="officeGlass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0D59D6" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#002D62" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id="routeStroke" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#E30613" />
            <stop offset="42%" stopColor="#0D59D6" />
            <stop offset="100%" stopColor="#00A66A" />
          </linearGradient>
          <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="12" stdDeviation="14" floodColor="#0D59D6" floodOpacity="0.16" />
          </filter>
        </defs>

        <rect width="720" height="520" rx="28" fill="url(#storySky)" />
        <circle className="story-sun" cx="610" cy="82" r="32" fill="#FFAA00" opacity="0.9" />

        <g className="story-cloud cloud-a">
          <ellipse cx="112" cy="92" rx="38" ry="18" fill="#FFFFFF" />
          <ellipse cx="144" cy="86" rx="34" ry="24" fill="#FFFFFF" />
          <ellipse cx="174" cy="94" rx="42" ry="18" fill="#FFFFFF" />
        </g>
        <g className="story-cloud cloud-b">
          <ellipse cx="432" cy="128" rx="34" ry="15" fill="#FFFFFF" />
          <ellipse cx="462" cy="122" rx="28" ry="20" fill="#FFFFFF" />
          <ellipse cx="492" cy="130" rx="40" ry="16" fill="#FFFFFF" />
        </g>

        <path d="M0 364 C92 318 148 348 228 322 C330 288 392 322 482 284 C582 242 650 276 720 238 L720 520 L0 520 Z" fill="#DDF2E8" />
        <path d="M0 400 C108 354 184 380 286 352 C430 312 536 342 720 294 L720 520 L0 520 Z" fill="#CFE7DA" />

        <g className="office" filter="url(#softShadow)">
          <rect x="510" y="162" width="118" height="206" rx="12" fill="url(#officeGlass)" />
          <rect x="540" y="118" width="82" height="250" rx="12" fill="#114FAF" />
          <rect x="554" y="136" width="18" height="18" rx="4" fill="#BFD9FF" />
          <rect x="586" y="136" width="18" height="18" rx="4" fill="#BFD9FF" />
          <rect x="554" y="172" width="18" height="18" rx="4" fill="#BFD9FF" />
          <rect x="586" y="172" width="18" height="18" rx="4" fill="#BFD9FF" />
          <rect x="554" y="208" width="18" height="18" rx="4" fill="#BFD9FF" />
          <rect x="586" y="208" width="18" height="18" rx="4" fill="#BFD9FF" />
          <rect x="566" y="318" width="34" height="50" rx="5" fill="#EAF3FF" />
          <text x="569" y="108" textAnchor="middle" fill="#002D62" fontSize="20" fontWeight="800">ALSTOM</text>
        </g>

        <g className="home-node home-one">
          <rect x="78" y="308" width="70" height="52" rx="8" fill="#FFFFFF" />
          <path d="M68 312 L113 278 L158 312 Z" fill="#E30613" />
          <circle cx="113" cy="378" r="24" fill="#FFFFFF" stroke="#0D59D6" strokeWidth="3" />
          <text x="113" y="386" textAnchor="middle" fill="#0D59D6" fontSize="18" fontWeight="800">1</text>
        </g>
        <g className="home-node home-two">
          <rect x="202" y="248" width="70" height="52" rx="8" fill="#FFFFFF" />
          <path d="M192 252 L237 218 L282 252 Z" fill="#0D59D6" />
          <circle cx="237" cy="318" r="24" fill="#FFFFFF" stroke="#E30613" strokeWidth="3" />
          <text x="237" y="326" textAnchor="middle" fill="#E30613" fontSize="18" fontWeight="800">2</text>
        </g>
        <g className="home-node home-three">
          <rect x="332" y="310" width="70" height="52" rx="8" fill="#FFFFFF" />
          <path d="M322 314 L367 280 L412 314 Z" fill="#00A66A" />
          <circle cx="367" cy="380" r="24" fill="#FFFFFF" stroke="#00A66A" strokeWidth="3" />
          <text x="367" y="388" textAnchor="middle" fill="#00A66A" fontSize="18" fontWeight="800">3</text>
        </g>

        <path className="route-line route-base" d="M113 378 C170 408 230 364 237 318 C254 222 374 224 367 380 C384 450 520 420 570 368" />
        <path className="route-line route-glow" d="M113 378 C170 408 230 364 237 318 C254 222 374 224 367 380 C384 450 520 420 570 368" />

        <g className="pulse-dot dot-one"><circle cx="113" cy="378" r="9" fill="#E30613" /></g>
        <g className="pulse-dot dot-two"><circle cx="237" cy="318" r="9" fill="#0D59D6" /></g>
        <g className="pulse-dot dot-three"><circle cx="367" cy="380" r="9" fill="#00A66A" /></g>

        <g className="story-car">
          <ellipse cx="0" cy="34" rx="48" ry="8" fill="#002D62" opacity="0.18" />
          <path d="M-58 24 L-54 2 C-50 -16 -36 -22 -12 -22 L20 -22 C36 -22 50 -10 58 4 L70 8 C78 10 82 16 82 24 L82 34 L-58 34 Z" fill="#E30613" stroke="#7A0610" strokeWidth="2" />
          <path d="M-18 -16 L-4 -34 L22 -34 C34 -34 44 -24 50 -14 L32 -14 L28 -16 Z" fill="#CFE7FF" stroke="#002D62" strokeWidth="2" />
          <circle cx="-28" cy="35" r="14" fill="#172033" />
          <circle cx="50" cy="35" r="14" fill="#172033" />
          <circle cx="-28" cy="35" r="6" fill="#C7D3E0" />
          <circle cx="50" cy="35" r="6" fill="#C7D3E0" />
          <circle cx="-4" cy="-22" r="7" fill="#F8C7A6" />
          <circle cx="26" cy="-22" r="7" fill="#F8C7A6" />
          <rect x="-12" y="-14" width="18" height="12" rx="4" fill="#0D59D6" />
          <rect x="18" y="-14" width="18" height="12" rx="4" fill="#FFAA00" />
        </g>

        <g className="benefit-pill pill-cost">
          <rect x="80" y="126" width="128" height="42" rx="21" fill="#FFFFFF" />
          <circle cx="102" cy="147" r="10" fill="#00A66A" />
          <text x="120" y="152" fill="#002D62" fontSize="15" fontWeight="700">Lower cost</text>
        </g>
        <g className="benefit-pill pill-safe">
          <rect x="268" y="86" width="154" height="42" rx="21" fill="#FFFFFF" />
          <circle cx="290" cy="107" r="10" fill="#0D59D6" />
          <text x="308" y="112" fill="#002D62" fontSize="15" fontWeight="700">Verified peers</text>
        </g>
        <g className="benefit-pill pill-eco">
          <rect x="424" y="392" width="132" height="42" rx="21" fill="#FFFFFF" />
          <circle cx="446" cy="413" r="10" fill="#00A66A" />
          <text x="464" y="418" fill="#002D62" fontSize="15" fontWeight="700">Less CO2</text>
        </g>
      </svg>
    </div>
  );
};
