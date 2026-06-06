import React from 'react';

export const RideNetworkBackground: React.FC = () => (
  <div className="ride-network-background" aria-hidden="true">
    <svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="networkRoute" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0D59D6" />
          <stop offset="52%" stopColor="#E30613" />
          <stop offset="100%" stopColor="#00A66A" />
        </linearGradient>
      </defs>
      <path className="network-route route-one" d="M90 610 C260 420 370 510 510 326 C650 144 790 248 1110 110" />
      <path className="network-route route-two" d="M70 210 C230 304 384 184 552 282 C724 382 860 612 1160 518" />
      <path className="network-route route-three" d="M180 760 C334 614 434 672 606 536 C780 396 878 314 1140 344" />

      <g className="network-node n1"><circle cx="90" cy="610" r="9" /></g>
      <g className="network-node n2"><circle cx="510" cy="326" r="9" /></g>
      <g className="network-node n3"><circle cx="1110" cy="110" r="9" /></g>
      <g className="network-node n4"><circle cx="552" cy="282" r="9" /></g>
      <g className="network-node n5"><circle cx="1160" cy="518" r="9" /></g>
      <g className="network-node n6"><circle cx="606" cy="536" r="9" /></g>

      <circle className="network-pod pod-one" r="7" fill="#E30613" />
      <circle className="network-pod pod-two" r="7" fill="#0D59D6" />
      <circle className="network-pod pod-three" r="7" fill="#00A66A" />
    </svg>
  </div>
);
