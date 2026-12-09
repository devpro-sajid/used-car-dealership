import React from 'react';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  size = 'md',
  className = '',
}) => {
  const iconDimensions =
    size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-11 h-11' : 'w-9 h-9';

  const textSize =
    size === 'sm'
      ? 'text-base sm:text-lg'
      : size === 'lg'
        ? 'text-xl sm:text-2xl'
        : 'text-lg sm:text-xl';

  const primaryTextColor = variant === 'dark' ? 'text-white' : 'text-[#0F172A]';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0 ${className}`}>
      {/* Custom Automotive + Instant Value Vector Mark */}
      <span
        className={`${iconDimensions} rounded-lg bg-slate-800/90 border border-slate-700/80 flex items-center justify-center shrink-0 shadow-xs`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-7 h-7"
        >
          {/* Amber Recovery Deck / Value Bar */}
          <path
            d="M5 29.5H35"
            stroke="#F59E0B"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <path
            d="M27 33H35"
            stroke="#F59E0B"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.75"
          />
          {/* Sleek Car Profile Silhouette */}
          <path
            d="M6.5 23.5L9.2 18.2C10.3 16.1 12.4 14.8 14.8 14.8H23.2C25.5 14.8 27.6 15.9 28.9 17.8L31.2 19.2L34.2 20.1C35.3 20.4 36 21.4 36 22.5V24.5C36 25.3 35.3 26 34.5 26H32.2M6.5 23.5C5.7 23.5 5 24.2 5 25V25C5 25.6 5.4 26 6 26H8.8M15.2 26H25.8"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Cabin Window Line */}
          <path
            d="M13 18.5H23.5L26 20.5H11.8L13 18.5Z"
            fill="#F59E0B"
            fillOpacity="0.25"
          />
          {/* Front & Rear Wheels */}
          <circle
            cx="12"
            cy="25.5"
            r="2.8"
            fill="#0F172A"
            stroke="#F59E0B"
            strokeWidth="2.2"
          />
          <circle
            cx="29"
            cy="25.5"
            r="2.8"
            fill="#0F172A"
            stroke="#F59E0B"
            strokeWidth="2.2"
          />
          {/* Instant Cash Coin Badge Top-Right */}
          <circle cx="31.5" cy="10.5" r="4.5" fill="#F59E0B" />
          <path
            d="M31.5 8.2V12.8M29.8 9.7H32.4C32.9 9.7 32.9 10.5 32.4 10.5H30.6C30.1 10.5 30.1 11.3 30.6 11.3H33.2"
            stroke="#0F172A"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </svg>
      </span>

      {/* Crisp Two-Tone Brand Wordmark */}
      <span className={`${textSize} font-extrabold tracking-tight leading-none ${primaryTextColor}`}>
        SellMyCar<span className="text-[#F59E0B]">Scrap</span>
      </span>
    </span>
  );
};
