import React from 'react';

export default function BioMercadoLogo({ className = 'w-10 h-10' }) {
  return (
    <img
      src="./logo.png"
      alt="BioMercado"
      className={`${className} rounded-lg object-cover shrink-0`}
    />
  );
}
