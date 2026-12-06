import React from 'react';
import { Sprout, ShoppingBasket, QrCode, Newspaper, Hexagon } from 'lucide-react';
import { UI_TEXT } from '../data/i18n';

const MOBILE_TABS = [
  { id: 'catalog', icon: Sprout },
  { id: 'orders', icon: ShoppingBasket },
  { id: 'traceability', icon: QrCode },
  { id: 'news', icon: Newspaper },
  { id: 'vecinos', icon: Hexagon },
];

export default function BottomNavigation({ activeTab, setActiveTab, cartCount, lang }) {
  const t = UI_TEXT[lang] || UI_TEXT.es;
  return (
    <nav
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#FAF8F5] border-t-2 border-[#1B4332]/15 px-1.5 py-1.5 shadow-lg no-print"
      aria-label="Navegación móvil"
    >
      <div className="grid grid-cols-5 gap-1 max-w-xl mx-auto">
        {MOBILE_TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`relative min-h-[54px] flex flex-col items-center justify-center rounded-2xl px-1 py-1.5 transition-colors ${
                active
                  ? 'bg-[#1B4332] text-[#FAF8F5] font-bold'
                  : 'text-[#1F2937] hover:bg-[#1B4332]/10 font-medium'
              }`}
            >
              <Icon className="w-5 h-5 mb-0.5" />
              <span className="text-[11px] leading-tight">{t.mobileNav[tab.id]}</span>
              {tab.id === 'orders' && cartCount > 0 && (
                <span className="absolute top-1 right-2 min-w-[18px] h-[18px] px-1 rounded-full bg-[#BC6C25] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                  {cartCount}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
