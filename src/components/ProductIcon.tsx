import React from 'react';
import type { ProductItem } from '../data/brandData';

interface ProductIconProps {
  slug: ProductItem['slug'];
  size?: 'sm' | 'lg';
}

export const ProductIcon: React.FC<ProductIconProps> = ({ slug, size = 'lg' }) => {
  const isBlue = slug === 'kits' || slug === 'mark';
  const bgColor = isBlue ? '#0475FC' : '#EB2B37';
  const dims = size === 'lg' ? 'w-[106px] h-[106px] sm:w-[118px] sm:h-[118px] rounded-[22px]' : 'w-10 h-10 rounded-[10px] shrink-0';

  return (
    <div
      className={`${dims} relative flex items-center justify-center overflow-hidden shadow-lg`}
      style={{ backgroundColor: bgColor }}
    >
      {/* Inner bold black-ink framed icon echoing Yellow Panther's HUNT/VAULT/TRAIL/ROAR tiles */}
      <svg
        viewBox="0 0 100 100"
        fill="none"
        className="w-[82%] h-[82%]"
        aria-hidden="true"
      >
        <rect
          x="4"
          y="4"
          width="92"
          height="92"
          rx="16"
          stroke="#050507"
          strokeWidth="6"
        />

        {slug === 'kits' && (
          /* KITS: Razor-sharp bento grid + feline eye slash */
          <g>
            <path d="M16 20H46V48H16V20Z" fill="#050507" />
            <path d="M54 20H84V36H54V20Z" fill="#050507" />
            <path d="M54 44H84V80H54V44Z" fill="#050507" />
            <path d="M16 56H46V80H16V56Z" fill="#050507" />
            <path d="M23 34C28 28 36 28 40 34C36 40 28 40 23 34Z" fill={bgColor} />
            <rect x="30.5" y="29.5" width="2.8" height="9" rx="1.4" fill="#050507" />
            <path d="M61 54L77 54M61 63L74 63M61 71L70 71" stroke={bgColor} strokeWidth="4" strokeLinecap="round" />
            <path d="M22 68L40 68" stroke={bgColor} strokeWidth="4" strokeLinecap="round" />
          </g>
        )}

        {slug === 'forge' && (
          /* FORGE: Custom code brackets + feline M-crown spark */
          <g>
            <path
              d="M17 72L28 26L50 45L72 26L83 72H67L62 50L50 61L38 50L33 72H17Z"
              fill="#050507"
            />
            <path d="M36 78H64" stroke="#050507" strokeWidth="6" strokeLinecap="round" />
            <circle cx="50" cy="24" r="6" fill="#050507" />
            <path d="M31 44L38 49L31 53" stroke={bgColor} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M69 44L62 49L69 53" stroke={bgColor} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}

        {slug === 'mark' && (
          /* MARK: Iconic M-cat helmet silhouette inspired by Marcathinks logo */
          <g>
            <path
              d="M18 76V26C18 22 23 20 26 23L47 41V56L26 42V66C26 73 22 76 18 76Z"
              fill="#050507"
            />
            <path
              d="M82 76V26C82 22 77 20 74 23L53 41V56L74 42V66C74 73 78 76 82 76Z"
              fill="#050507"
            />
            <path
              d="M28 54C33 50 40 52 44 58C38 62 32 61 28 54Z"
              fill="#050507"
            />
            <path
              d="M72 54C67 50 60 52 56 58C62 62 68 61 72 54Z"
              fill="#050507"
            />
            <path d="M45 66H55L50 72L45 66Z" fill="#050507" />
            <path
              d="M39 76C44 81 50 77 50 72C50 77 56 81 61 76"
              stroke="#050507"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
          </g>
        )}

        {slug === 'pulse' && (
          /* PULSE: Precision target reticle + ascending growth strike */
          <g>
            <circle cx="50" cy="50" r="30" stroke="#050507" strokeWidth="6" />
            <path d="M50 13V26M50 74V87M13 50H26M74 50H87" stroke="#050507" strokeWidth="6" strokeLinecap="round" />
            <path
              d="M31 61L43 47L53 55L69 36"
              stroke="#050507"
              strokeWidth="6.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M57 36H69V48"
              stroke="#050507"
              strokeWidth="6.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        )}
      </svg>
    </div>
  );
};
