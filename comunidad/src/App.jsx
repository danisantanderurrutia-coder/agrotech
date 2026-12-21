import React, { useEffect, useState } from 'react';
import { ArrowLeft, Globe, Monitor, Smartphone } from 'lucide-react';
import {
  INITIAL_ORDERS,
  INITIAL_PRODUCTS,
  PRODUCERS,
  ROLES,
} from './data/mockData';
import { UI_TEXT } from './data/i18n';
import { fetchSharedTerritoryContext } from './data/apiBridge';
import Sidebar from './components/Sidebar';
import BottomNavigation from './components/BottomNavigation';
import WhatsAppAssistButton from './components/WhatsAppAssistButton';
import CatalogView from './components/CatalogView';
import OrdersEscrowView from './components/OrdersEscrowView';
import TraceabilityImpactView from './components/TraceabilityImpactView';
import NewsFeedView from './components/NewsFeedView';
import VecinosPanalView from './components/VecinosPanalView';
import BioMercadoLogo from './components/BioMercadoLogo';

export default function App() {
  const [lang, setLang] = useState('es');
  const [mobilePreview, setMobilePreview] = useState(false);
  const [role, setRole] = useState('buyer');
  const [activeTab, setActiveTab] = useState('catalog');
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [producers, setProducers] = useState(PRODUCERS);
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [cart, setCart] = useState({
    'sku-tomate-limachino': 4,
    'sku-zapallo-camote': 5,
    'sku-poroto-granado': 3,
  });
  const [selectedQrId, setSelectedQrId] = useState(INITIAL_ORDERS[0].qrCodeId);
  const [producerFilterId, setProducerFilterId] = useState(null);
  const [territoryContext, setTerritoryContext] = useState({ connected: false });

  useEffect(() => {
    fetchSharedTerritoryContext().then(setTerritoryContext);
  }, []);

  function handleUpdateProduct(skuId, patch) {
    setProducts((prev) =>
      prev.map((item) => (item.id === skuId ? { ...item, ...patch } : item))
    );
  }

  function handleAddToCart(skuId, qty = 1) {
    setCart((prev) => ({
      ...prev,
      [skuId]: (prev[skuId] || 0) + qty,
    }));
  }

  function handleRemoveFromCart(skuId, qty = 1) {
    setCart((prev) => {
      const next = Math.max(0, (prev[skuId] || 0) - qty);
      return { ...prev, [skuId]: next };
    });
  }

  function handleApplyPresetBasket(items) {
    const next = {};
    items.forEach(({ skuId, qty }) => {
      next[skuId] = qty;
    });
    setCart(next);
  }

  function handleClearCart() {
    setCart({});
  }

  function handleCreateOrder(newOrder) {
    setOrders((prev) => [newOrder, ...prev]);
    setSelectedQrId(newOrder.qrCodeId);
  }

  function handleReleaseEscrow(orderId) {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId
          ? { ...o, escrowStatus: 'Liberado al productor' }
          : o
      )
    );
  }

  function handleUpdateProducerRubric(producerId, rubricLevel) {
    setProducers((prev) =>
      prev.map((p) => (p.id === producerId ? { ...p, rubricLevel } : p))
    );
  }

  function handleOpenQr(qrCodeId) {
    setSelectedQrId(qrCodeId);
    setActiveTab('traceability');
  }

  function handleViewProducerCatalog(producerId) {
    setProducerFilterId(producerId);
    setRole('buyer');
    setActiveTab('catalog');
  }

  const cartCount = Object.values(cart).reduce((s, q) => s + q, 0);
  const t = UI_TEXT[lang] || UI_TEXT.es;
  const toggleLang = () => setLang((prev) => (prev === 'es' ? 'en' : 'es'));

  if (mobilePreview) {
    return (
      <div className="min-h-screen bg-[#111827] text-[#FAF8F5] flex flex-col items-center justify-center p-4 gap-4">
        <div className="flex flex-wrap items-center justify-between gap-4 w-full max-w-[420px] bg-[#1B4332] px-4 py-2.5 rounded-2xl border border-white/15 shadow-lg">
          <div className="flex items-center gap-2 text-xs font-bold">
            <Smartphone className="w-4 h-4 text-[#34D399]" />
            <span>Vista Celular · 390 × 780 px</span>
          </div>
          <button
            type="button"
            onClick={() => setMobilePreview(false)}
            className="px-3 py-1.5 rounded-xl bg-[#BC6C25] hover:opacity-90 text-white text-xs font-bold inline-flex items-center gap-1.5"
          >
            <Monitor className="w-3.5 h-3.5" />
            {t.desktopReturnBtn}
          </button>
        </div>

        <div className="rounded-[36px] border-[8px] border-[#1F2937] bg-[#FAF8F5] shadow-2xl overflow-hidden">
          <iframe
            title="BioMercado Vista Celular"
            src="./?mobilePreview=1"
            className="w-[390px] h-[760px] border-0 block bg-[#FAF8F5]"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1F2937] flex">
      {/* Navegación Lateral Escritorio (>= 1024px) */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        role={role}
        setRole={setRole}
        cartCount={cartCount}
        territoryContext={territoryContext}
        lang={lang}
        onToggleLang={toggleLang}
        onOpenMobilePreview={() => setMobilePreview(true)}
      />

      {/* Contenedor Principal */}
      <div className="flex-1 flex flex-col min-w-0 pb-24 lg:pb-8">
        {/* Cabecera Móvil / Tablet (< 1024px) */}
        <header className="lg:hidden sticky top-0 z-30 bg-[#1B4332] text-[#FAF8F5] px-4 py-3 shadow-sm space-y-2.5 no-print">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <a
                href="http://localhost:7777/"
                aria-label="Volver a Productos"
                className="min-h-[38px] px-2.5 py-1.5 rounded-xl bg-white/10 text-xs font-bold inline-flex items-center gap-1"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                {t.backProducts}
              </a>
              <BioMercadoLogo className="w-8 h-8 shrink-0" />
              <div>
                <h1 className="text-base font-extrabold leading-tight">
                  BioMercado
                </h1>
                <p className="text-[11px] text-[#FAF8F5]/80">
                  {t.mobileSubtitle}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={toggleLang}
              className="min-h-[36px] text-[11px] font-bold px-2.5 py-1 rounded-xl bg-[#BC6C25] text-white inline-flex items-center gap-1"
            >
              <Globe className="w-3.5 h-3.5" />
              {lang === 'en' ? 'Ver en Español' : 'EN'}
            </button>
          </div>

          {/* Selector rápido de perfil en móvil */}
          <div className="grid grid-cols-3 gap-1.5" role="group" aria-label="Selector de rol">
            {ROLES.map((r) => {
              const active = r.id === role;
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setRole(r.id)}
                  className={`min-h-[38px] px-2 py-1 rounded-xl text-xs font-bold transition-colors ${
                    active
                      ? 'bg-[#FAF8F5] text-[#1B4332]'
                      : 'bg-white/10 text-[#FAF8F5]/85'
                  }`}
                >
                  {t.roles[r.id]?.short || r.shortLabel}
                </button>
              );
            })}
          </div>
        </header>

        {/* Área de Contenido */}
        <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6">
          {activeTab === 'catalog' && (
            <CatalogView
              role={role}
              products={products}
              producers={producers}
              onUpdateProduct={handleUpdateProduct}
              cart={cart}
              onAddToCart={handleAddToCart}
              onRemoveFromCart={handleRemoveFromCart}
              onGoToOrders={() => setActiveTab('orders')}
              producerFilterId={producerFilterId}
              onClearProducerFilter={() => setProducerFilterId(null)}
            />
          )}

          {activeTab === 'orders' && (
            <OrdersEscrowView
              role={role}
              products={products}
              producers={producers}
              cart={cart}
              onApplyPresetBasket={handleApplyPresetBasket}
              onClearCart={handleClearCart}
              orders={orders}
              onCreateOrder={handleCreateOrder}
              onReleaseEscrow={handleReleaseEscrow}
              onOpenQr={handleOpenQr}
            />
          )}

          {activeTab === 'traceability' && (
            <TraceabilityImpactView
              role={role}
              orders={orders}
              producers={producers}
              selectedQrId={selectedQrId}
              onSelectQrId={setSelectedQrId}
              onUpdateProducerRubric={handleUpdateProducerRubric}
            />
          )}

          {activeTab === 'news' && (
            <NewsFeedView
              onViewProducerCatalog={handleViewProducerCatalog}
            />
          )}

          {activeTab === 'vecinos' && (
            <VecinosPanalView territoryContext={territoryContext} />
          )}
        </main>
      </div>

      {/* Asistencia directa WhatsApp */}
      <WhatsAppAssistButton role={role} />

      {/* Navegación Inferior Móvil (< 1024px) */}
      <BottomNavigation
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cartCount={cartCount}
        lang={lang}
      />
    </div>
  );
}
