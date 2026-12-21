import React from 'react';
import { MessageCircle } from 'lucide-react';

export default function WhatsAppAssistButton({ role }) {
  const text = encodeURIComponent(
    role === 'producer'
      ? 'Hola Coordinador BioMercado, necesito ayuda para cargar mi cosecha semanal.'
      : 'Hola Coordinador BioMercado, tengo una consulta sobre mi pedido colectivo en O’Higgins.'
  );
  const href = `https://wa.me/56984123456?text=${text}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Asistencia directa por WhatsApp con el coordinador territorial"
      className="fixed bottom-20 lg:bottom-6 right-4 z-30 inline-flex items-center gap-2 min-h-[48px] px-4 py-2.5 rounded-2xl bg-[#2D6A4F] hover:bg-[#1B4332] text-white font-bold text-sm shadow-lg border border-white/20 transition-colors no-print"
    >
      <MessageCircle className="w-5 h-5 shrink-0" />
      <span className="hidden sm:inline">Ayuda Coordinador</span>
      <span className="sm:hidden">Ayuda</span>
    </a>
  );
}
