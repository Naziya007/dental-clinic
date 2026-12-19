export function LogoMark({ size = 42 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" className="logo-mark">
      <defs>
        <linearGradient id="hd-g" x1="6" y1="4" x2="42" y2="46" gradientUnits="userSpaceOnUse">
          <stop stopColor="#14a6a0" />
          <stop offset="1" stopColor="#0a5c5f" />
        </linearGradient>
        <linearGradient id="hd-h" x1="14" y1="0" x2="34" y2="0" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ffe6a3" />
          <stop offset="1" stopColor="#ffc34d" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="14" fill="url(#hd-g)" />
      <path d="M24 17.500c-3.200-2.400-9.500-1.500-9.500 4.500 0 3.600 1.300 5.600 1.900 9.200.6 3.800 1.300 8.300 3.300 8.300 2 0 1.900-5.200 4.300-5.200s2.300 5.200 4.300 5.200c2 0 2.700-4.500 3.300-8.300.6-3.600 1.900-5.600 1.900-9.200 0-6-6.300-6.900-9.500-4.500Z" fill="#fff" />
      <path d="M19.500 21.500c.8-1.600 2.400-2.200 3.800-1.800" fill="none" stroke="#bfe7e5" strokeWidth="1.600" strokeLinecap="round" />
      <ellipse cx="24" cy="11" rx="9.500" ry="3.200" fill="none" stroke="url(#hd-h)" strokeWidth="2.200" />
    </svg>
  );
}

export default function Logo({ light = false, tagline = true }) {
  return (
    <>
      <LogoMark />
      <span className="logo-text">
        <span className="logo-word">
          Halo<em>Dental</em>
        </span>
        {tagline && <small>Family &amp; Cosmetic Clinic</small>}
      </span>
    </>
  );
}
