interface BrandLogoProps {
  className?: string;
  tone?: 'dark' | 'light';
}

export function BrandLogo({ className = '', tone = 'dark' }: BrandLogoProps) {
  const strokeColor = tone === 'dark' ? '#293A30' : '#F4F1E9';
  const accentColor = '#A68D68';

  return (
    <svg
      viewBox="0 0 36 36"
      width="34"
      height="34"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Restrained viewfinder corners */}
      <path
        d="M3 10V4.5C3 3.67157 3.67157 3 4.5 3H10"
        stroke={strokeColor}
        strokeWidth="1.4"
        strokeLinecap="square"
      />
      <path
        d="M26 3H31.5C32.3284 3 33 3.67157 33 4.5V10"
        stroke={strokeColor}
        strokeWidth="1.4"
        strokeLinecap="square"
      />
      <path
        d="M33 26V31.5C33 32.3284 32.3284 33 31.5 33H26"
        stroke={strokeColor}
        strokeWidth="1.4"
        strokeLinecap="square"
      />
      <path
        d="M10 33H4.5C3.67157 33 3 32.3284 3 31.5V26"
        stroke={strokeColor}
        strokeWidth="1.4"
        strokeLinecap="square"
      />

      {/* Lens ring & savanna horizon / acacia silhouette */}
      <circle cx="18" cy="18" r="9.5" stroke={accentColor} strokeWidth="1.2" />
      <path
        d="M9.5 21.5C13 20.4 23 20.4 26.5 21.5"
        stroke={strokeColor}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M18 20.8V15.5M18 15.5C15.5 14.5 13.8 14.2 12.2 14.4M18 15.5C20.5 14.5 22.2 14.2 23.8 14.4"
        stroke={strokeColor}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
