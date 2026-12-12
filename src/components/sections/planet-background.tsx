/** Decorative component. The interface and text are always real HTML. */
export function PlanetBackground() {
  return (
    <svg width="700" height="340" viewBox="0 0 700 340" fill="none" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="ce-world" cx=".56" cy="0" r=".75">
          <stop stopColor="#266bb3"/><stop offset=".24" stopColor="#103662"/>
          <stop offset=".54" stopColor="#071a37"/><stop offset=".9" stopColor="#030711"/>
        </radialGradient>
        <linearGradient id="ce-limb" x1="0" y1="1" x2="1" y2="0" gradientUnits="objectBoundingBox">
          <stop stopColor="#256bff" stopOpacity=".02"/><stop offset=".32" stopColor="#297eff" stopOpacity=".68"/>
          <stop offset=".67" stopColor="#bfeeff"/><stop offset="1" stopColor="#3277ff" stopOpacity=".13"/>
        </linearGradient>
        <radialGradient id="ce-shade">
          <stop stopColor="#03122b" stopOpacity="0"/><stop offset="1" stopColor="#030711" stopOpacity=".93"/>
        </radialGradient>
        <linearGradient id="ce-fade" x2="0" y2="1" gradientUnits="objectBoundingBox">
          <stop offset=".07" stopColor="#030711" stopOpacity="0"/><stop offset=".8" stopColor="#030711" stopOpacity=".33"/>
          <stop offset="1" stopColor="#030711"/>
        </linearGradient>
        <filter id="ce-glow"><feGaussianBlur stdDeviation="9"/></filter>
        <filter id="ce-grain" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".017 .039" numOctaves="4" seed="39"/>
          <feColorMatrix type="saturate" values="0"/>
          <feComponentTransfer><feFuncA type="linear" slope=".34"/></feComponentTransfer>
        </filter>
        <clipPath id="ce-clip"><circle cx="437" cy="568" r="415"/></clipPath>
      </defs>
      <path d="M44 283C104 225 212 173 327 140 458 102 596 92 679 113" stroke="#518ed0" strokeOpacity=".42" strokeDasharray="3 6"/>
      <path d="M42 269C173 171 497 78 655 97" stroke="#258bff" strokeOpacity=".15"/>
      <circle cx="82" cy="106" r="1.8" fill="#c8e7ff" opacity=".65"/>
      <circle cx="230" cy="69" r="1.1" fill="#9ac7ff" opacity=".62"/>
      <circle cx="359" cy="107" r="1.5" fill="#cae8ff" opacity=".68"/>
      <circle cx="500" cy="49" r="1.4" fill="#91c4ff" opacity=".65"/>
      <circle cx="622" cy="69" r="1.4" fill="#fff" opacity=".52"/>
      <circle cx="174" cy="136" r="1" fill="#a6d9ff" opacity=".43"/>
      <circle cx="437" cy="568" r="415" stroke="url(#ce-limb)" strokeWidth="24" filter="url(#ce-glow)" opacity=".72"/>
      <circle cx="437" cy="568" r="415" fill="url(#ce-world)" stroke="url(#ce-limb)" strokeWidth="2.4"/>
      <g clipPath="url(#ce-clip)">
        <rect x="0" y="145" width="700" height="200" filter="url(#ce-grain)" opacity=".54" style={{mixBlendMode:"soft-light"}}/>
        <rect x="0" y="146" width="700" height="197" fill="url(#ce-shade)" opacity=".25"/>
      </g>
      <path d="M42 293C208 316 550 208 676 107" stroke="#459cff" strokeOpacity=".44" strokeWidth="1.2"/>
      <circle cx="502" cy="216" r="3.3" fill="#8fcfff" opacity=".9"/>
      <rect x="0" y="145" width="700" height="195" fill="url(#ce-fade)"/>
    </svg>
  );
}
