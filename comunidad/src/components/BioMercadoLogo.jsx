import React from 'react';

export default function BioMercadoLogo({ className = 'w-10 h-10' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <polygon
        points="32,3 58,18 58,46 32,61 6,46 6,18"
        fill="#1B4332"
        stroke="#2D6A4F"
        strokeWidth="2.5"
      />
      <path
        d="M16 42 C22 36, 42 36, 48 42 L44 48 C38 44, 26 44, 20 48 Z"
        fill="#BC6C25"
      />
      <path
        d="M32 39 V23"
        stroke="#FAF8F5"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M32 28 C24 28, 19 22, 21 15 C28 15, 32 20, 32 28 Z"
        fill="#34D399"
      />
      <path
        d="M32 25 C40 25, 45 19, 43 12 C36 12, 32 17, 32 25 Z"
        fill="#FAF8F5"
      />
    </svg>
  );
}
