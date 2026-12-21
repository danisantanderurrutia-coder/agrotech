import React, { useMemo, useState } from 'react';
import {
  Plus,
  Minus,
  Award,
  MapPin,
  Clock,
  TrendingUp,
  ShoppingBasket,
  Filter,
  CheckCircle2,
} from 'lucide-react';
import { PICKUP_HUBS, RUBRIC_LEVELS } from '../data/mockData';
import { formatShortClp, savingsPct } from '../utils/formatters';

export default function CatalogView({
  role,
  products,
  producers,
  onUpdateProduct,
  cart,
  onAddToCart,
  onRemoveFromCart,
  onGoToOrders,
  producerFilterId,
  onClearProducerFilter,
}) {
  const [hubFilter, setHubFilter] = useState('all');
  const [minRubric, setMinRubric] = useState(1);
  const [onlyWomen, setOnlyWomen] = useState(false);

  const producerMap = useMemo(() => {
    const map = {};
    producers.forEach((p) => {
      map[p.id] = p;
    });
    return map;
  }, [producers]);

  // Productor activo simulado para Vista Productor (Zero-Typing UX)
  const activeProducer = producers[0];
  const myProducts = useMemo(
    () => products.filter((p) => p.producerId === activeProducer.id),
    [products, activeProducer.id]
  );

  const filteredProducts = useMemo(() => {
    return products.filter((sku) => {
      const prod = producerMap[sku.producerId];
      if (!prod) return false;
      if (producerFilterId && sku.producerId !== producerFilterId) return false;
      if (hubFilter !== 'all' && sku.hubId !== hubFilter) return false;
      if (prod.rubricLevel < minRubric) return false;
      if (onlyWomen && !prod.isWoman) return false;
      return true;
    });
  }, [products, producerMap, producerFilterId, hubFilter, minRubric, onlyWomen]);

  const cartSummary = useMemo(() => {
    let totalEco = 0;
    let totalSuper = 0;
    let totalUnits = 0;
    Object.entries(cart).forEach(([skuId, qty]) => {
      if (qty <= 0) return;
      const item = products.find((p) => p.id === skuId);
      if (!item) return;
      totalEco += item.producerPriceClp * qty;
      totalSuper += item.supermarketAvgClp * qty;
      totalUnits += qty;
    });
    return {
      totalEco,
      totalSuper,
      saved: Math.max(0, totalSuper - totalEco),
      totalUnits,
    };
  }, [cart, products]);

  // ═══════════════════════════════════════════════════════════════════════════
  // VISTA PRODUCTOR AFC (ZERO-TYPING UX)
  // ═══════════════════════════════════════════════════════════════════════════
  if (role === 'producer') {
    const rubric = RUBRIC_LEVELS[activeProducer.rubricLevel];
    const weeklyNetTotal = myProducts.reduce(
      (sum, item) => sum + item.availableQty * item.producerPriceClp * 0.9,
      0
    );
    const weeklyTraditionalTotal = myProducts.reduce(
      (sum, item) => sum + item.availableQty * item.traditionalIntermediaryClp,
      0
    );

    return (
      <div className="space-y-5">
        {/* Cabecera Ventana Semanal + Rúbrica */}
        <section className="bg-white rounded-2xl border border-[#1B4332]/15 p-5 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#BC6C25]">
                <Clock className="w-4 h-4" />
                Ventana de Oferta: Lunes a Miércoles (≥96 h antes del despacho)
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#1B4332] mt-1">
                Mi Cosecha de la Semana · {activeProducer.farmName}
              </h2>
              <p className="text-sm text-[#1F2937]/75">
                Toca <strong>+</strong> o <strong>−</strong> para ajustar kilos y precio sin escribir en teclado.
              </p>
            </div>
            <div className={`px-3.5 py-2 rounded-2xl border text-xs font-bold flex items-center gap-2 self-start ${rubric.badgeClass}`}>
              <Award className="w-4 h-4 shrink-0" />
              <div>
                <div>{rubric.name}</div>
                <div className="text-[11px] font-normal opacity-90">
                  Suelo · Agua · Biodiversidad · 0% Síntesis · Coop.
                </div>
              </div>
            </div>
          </div>

          {/* Resumen financiero en tiempo real */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="bg-[#FAF8F5] rounded-2xl p-4 border border-[#1B4332]/10">
              <div className="text-xs font-semibold text-[#1F2937]/70">
                Ingreso neto estimado (90% para ti)
              </div>
              <div className="text-2xl font-extrabold text-[#1B4332] tabular-nums mt-1">
                {formatShortClp(weeklyNetTotal)}
              </div>
              <div className="text-[11px] text-[#2D6A4F] font-semibold mt-0.5">
                Descontando 10% comisión plataforma
              </div>
            </div>
            <div className="bg-[#FAF8F5] rounded-2xl p-4 border border-[#1B4332]/10">
              <div className="text-xs font-semibold text-[#1F2937]/70">
                Circuito tradicional (intermediario)
              </div>
              <div className="text-2xl font-bold text-[#1F2937]/70 tabular-nums mt-1 line-through">
                {formatShortClp(weeklyTraditionalTotal)}
              </div>
              <div className="text-[11px] text-[#BC6C25] font-semibold mt-0.5">
                Ganas +{formatShortClp(Math.max(0, weeklyNetTotal - weeklyTraditionalTotal))} directo
              </div>
            </div>
            <div className="bg-[#1B4332] text-[#FAF8F5] rounded-2xl p-4 flex flex-col justify-between">
              <div className="text-xs font-semibold text-[#FAF8F5]/80">
                Punto de entrega asignado
              </div>
              <div className="text-base font-extrabold mt-1">
                Acopio Rancagua · Jueves AM
              </div>
              <div className="text-[11px] text-[#FAF8F5]/80 mt-0.5">
                Pago asegurado en garantía (Escrow)
              </div>
            </div>
          </div>
        </section>

        {/* Tarjetas táctiles Zero-Typing */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {myProducts.map((sku) => {
            const netPerUnit = Math.round(sku.producerPriceClp * 0.9);
            const totalNet = netPerUnit * sku.availableQty;
            const traditionalTotal = sku.traditionalIntermediaryClp * sku.availableQty;
            return (
              <div
                key={sku.id}
                className="bg-white rounded-2xl border-2 border-[#1B4332]/15 p-5 shadow-sm flex flex-col justify-between gap-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="text-4xl" aria-hidden="true">
                      {sku.emoji}
                    </span>
                    <div>
                      <h3 className="text-lg font-extrabold text-[#1F2937] leading-snug">
                        {sku.name}
                      </h3>
                      <p className="text-xs font-semibold text-[#2D6A4F]">
                        Cosecha: {sku.harvestDay} · Comprometido: {sku.committedQty} {sku.unit}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Controles táctiles de Cantidad */}
                <div className="bg-[#FAF8F5] rounded-2xl p-3.5 border border-[#1B4332]/10 space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <div className="text-xs font-bold text-[#1F2937]/75">
                        Cantidad disponible ({sku.unit})
                      </div>
                      <div className="text-2xl font-black text-[#1B4332] tabular-nums">
                        {sku.availableQty} {sku.unit}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateProduct(sku.id, {
                            availableQty: Math.max(0, sku.availableQty - sku.step),
                          })
                        }
                        aria-label={`Restar ${sku.step} ${sku.unit} de ${sku.name}`}
                        className="min-w-[52px] min-h-[52px] rounded-2xl bg-white border-2 border-[#1B4332]/25 text-[#1B4332] hover:bg-[#1B4332]/10 flex items-center justify-center font-bold shadow-sm active:scale-95"
                      >
                        <Minus className="w-6 h-6" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateProduct(sku.id, {
                            availableQty: sku.availableQty + sku.step,
                          })
                        }
                        aria-label={`Sumar ${sku.step} ${sku.unit} de ${sku.name}`}
                        className="min-w-[52px] min-h-[52px] rounded-2xl bg-[#1B4332] text-white hover:bg-[#2D6A4F] flex items-center justify-center font-bold shadow-sm active:scale-95"
                      >
                        <Plus className="w-6 h-6" />
                      </button>
                    </div>
                  </div>

                  {/* Controles táctiles de Precio */}
                  <div className="flex items-center justify-between gap-3 pt-2 border-t border-[#1B4332]/10">
                    <div>
                      <div className="text-xs font-bold text-[#1F2937]/75">
                        Precio publicación / {sku.unit}
                      </div>
                      <div className="text-xl font-extrabold text-[#BC6C25] tabular-nums">
                        {formatShortClp(sku.producerPriceClp)}
                      </div>
                      <div className="text-[11px] text-[#1F2937]/70 tabular-nums">
                        Recibes neto: <strong>{formatShortClp(netPerUnit)}</strong>/{sku.unit}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateProduct(sku.id, {
                            producerPriceClp: Math.max(300, sku.producerPriceClp - 50),
                          })
                        }
                        aria-label={`Bajar precio de ${sku.name}`}
                        className="min-w-[48px] min-h-[48px] rounded-2xl bg-white border-2 border-[#BC6C25]/40 text-[#BC6C25] hover:bg-[#BC6C25]/10 flex items-center justify-center font-bold"
                      >
                        <Minus className="w-5 h-5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateProduct(sku.id, {
                            producerPriceClp: sku.producerPriceClp + 50,
                          })
                        }
                        aria-label={`Subir precio de ${sku.name}`}
                        className="min-w-[48px] min-h-[48px] rounded-2xl bg-[#BC6C25] text-white hover:opacity-90 flex items-center justify-center font-bold"
                      >
                        <Plus className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Comparativa en vivo */}
                <div className="flex items-center justify-between text-xs bg-[#2D6A4F]/10 text-[#1B4332] px-3.5 py-2.5 rounded-xl font-semibold tabular-nums">
                  <span>Ingreso neto lote: {formatShortClp(totalNet)}</span>
                  <span>vs Tradicional: {formatShortClp(traditionalTotal)}</span>
                </div>
              </div>
            );
          })}
        </section>
      </div>
    );
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // VISTA COMPRADOR / COORDINADOR (CATÁLOGO CONSOLIDADO MULTI-COLUMNA)
  // ═══════════════════════════════════════════════════════════════════════════
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-8 xl:col-span-9 space-y-5">
        {/* Barra de Filtros */}
        <section className="bg-white rounded-2xl border border-[#1B4332]/15 p-4 sm:p-5 shadow-sm space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-xl font-extrabold text-[#1B4332]">
                Catálogo Regional Consolidado · O’Higgins
              </h2>
              <p className="text-xs sm:text-sm text-[#1F2937]/75">
                Cosecha directa de Colchagua y Cachapoal · 15%–20% más económico que supermercados.
              </p>
            </div>
            {producerFilterId && (
              <button
                type="button"
                onClick={onClearProducerFilter}
                className="text-xs font-bold px-3 py-1.5 rounded-xl bg-[#BC6C25]/15 text-[#BC6C25] hover:bg-[#BC6C25]/25"
              >
                ✕ Quitar filtro de predio
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="inline-flex items-center gap-1 text-xs font-bold text-[#1F2937]/70 mr-1">
              <Filter className="w-3.5 h-3.5" /> Acopio:
            </span>
            {[
              { id: 'all', label: 'Todos los acopios' },
              ...PICKUP_HUBS.map((h) => ({ id: h.id, label: h.name })),
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setHubFilter(opt.id)}
                className={`min-h-[40px] px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
                  hubFilter === opt.id
                    ? 'bg-[#1B4332] text-white border-[#1B4332]'
                    : 'bg-[#FAF8F5] text-[#1F2937] border-[#1B4332]/15 hover:bg-[#1B4332]/10'
                }`}
              >
                {opt.label}
              </button>
            ))}

            <select
              aria-label="Nivel mínimo de atributo sostenible"
              value={minRubric}
              onChange={(e) => setMinRubric(Number(e.target.value))}
              className="min-h-[40px] px-3 py-1.5 rounded-xl text-xs font-bold bg-[#FAF8F5] border border-[#1B4332]/15 text-[#1F2937]"
            >
              <option value={1}>Rúbrica: Todos (N1–N4)</option>
              <option value={2}>Rúbrica: Nivel 2+</option>
              <option value={3}>Rúbrica: Nivel 3+ (Agroecológico)</option>
              <option value={4}>Rúbrica: Nivel 4 (Regenerativo)</option>
            </select>

            <button
              type="button"
              onClick={() => setOnlyWomen((v) => !v)}
              className={`min-h-[40px] px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
                onlyWomen
                  ? 'bg-[#BC6C25] text-white border-[#BC6C25]'
                  : 'bg-[#FAF8F5] text-[#1F2937] border-[#1B4332]/15 hover:bg-[#BC6C25]/10'
              }`}
            >
              👩‍🌾 Agricultoras Mujeres
            </button>
          </div>
        </section>

        {/* Grid de Productos */}
        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredProducts.map((sku) => {
            const prod = producerMap[sku.producerId];
            const rubric = RUBRIC_LEVELS[prod.rubricLevel];
            const pct = savingsPct(sku.producerPriceClp, sku.supermarketAvgClp);
            const inCartQty = cart[sku.id] || 0;
            const hub = PICKUP_HUBS.find((h) => h.id === sku.hubId);

            return (
              <article
                key={sku.id}
                className="bg-white rounded-2xl border border-[#1B4332]/15 p-4 shadow-sm flex flex-col justify-between gap-3"
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-3xl" aria-hidden="true">
                      {sku.emoji}
                    </span>
                    <span
                      className={`text-[11px] font-bold px-2.5 py-1 rounded-full border ${rubric.badgeClass}`}
                    >
                      {rubric.short}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-extrabold text-[#1F2937] leading-snug">
                      {sku.name}
                    </h3>
                    <p className="text-xs text-[#1F2937]/75 mt-0.5">
                      {prod.farmName} · {prod.commune}
                      {prod.isWoman ? ' · 👩‍🌾' : ''}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#2D6A4F]">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    <span>{hub?.name}</span>
                  </div>

                  {/* Comparador Supermercados */}
                  <div className="bg-[#FAF8F5] rounded-xl p-3 border border-[#1B4332]/10 space-y-1">
                    <div className="flex items-baseline justify-between">
                      <span className="text-lg font-black text-[#1B4332] tabular-nums">
                        {formatShortClp(sku.producerPriceClp)}{' '}
                        <span className="text-xs font-semibold text-[#1F2937]/70">
                          / {sku.unit}
                        </span>
                      </span>
                      <span className="px-2 py-0.5 rounded-lg bg-[#2D6A4F] text-white text-[11px] font-bold tabular-nums">
                        -{pct}% ahorro
                      </span>
                    </div>
                    <div className="text-[11px] text-[#1F2937]/65 tabular-nums">
                      Líder / Jumbo / Unimarc prom.:{' '}
                      <span className="line-through">
                        {formatShortClp(sku.supermarketAvgClp)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Stock + Botón agregar */}
                <div className="pt-1 flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#1F2937]/75 tabular-nums">
                    Disp.: {sku.availableQty} {sku.unit}
                  </span>

                  {inCartQty === 0 ? (
                    <button
                      type="button"
                      onClick={() => onAddToCart(sku.id, 1)}
                      className="min-h-[44px] px-4 py-2 rounded-xl bg-[#1B4332] hover:bg-[#2D6A4F] text-white text-xs font-bold flex items-center gap-1.5 transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                      Agregar
                    </button>
                  ) : (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onRemoveFromCart(sku.id, 1)}
                        className="min-w-[40px] min-h-[40px] rounded-xl bg-[#FAF8F5] border border-[#1B4332]/25 text-[#1B4332] flex items-center justify-center font-bold"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="min-w-[28px] text-center text-sm font-extrabold tabular-nums">
                        {inCartQty}
                      </span>
                      <button
                        type="button"
                        onClick={() => onAddToCart(sku.id, 1)}
                        className="min-w-[40px] min-h-[40px] rounded-xl bg-[#1B4332] text-white flex items-center justify-center font-bold"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </section>
      </div>

      {/* Panel Resumen Lateral Fijo (Escritorio) */}
      <aside className="lg:col-span-4 xl:col-span-3 bg-white rounded-2xl border border-[#1B4332]/15 p-5 shadow-sm lg:sticky lg:top-6 space-y-4">
        <div className="flex items-center gap-2 text-[#1B4332]">
          <ShoppingBasket className="w-5 h-5" />
          <h3 className="text-base font-extrabold">Tu Canasta Colectiva</h3>
        </div>

        <div className="bg-[#FAF8F5] rounded-2xl p-4 border border-[#1B4332]/10 space-y-2 tabular-nums">
          <div className="flex justify-between text-xs text-[#1F2937]/75">
            <span>Unidades seleccionadas</span>
            <strong className="text-[#1F2937]">{cartSummary.totalUnits}</strong>
          </div>
          <div className="flex justify-between text-xs text-[#1F2937]/75">
            <span>Referencia supermercados</span>
            <span className="line-through">{formatShortClp(cartSummary.totalSuper)}</span>
          </div>
          <div className="flex justify-between text-base font-extrabold text-[#1B4332] pt-2 border-t border-[#1B4332]/10">
            <span>Total BioMercado</span>
            <span>{formatShortClp(cartSummary.totalEco)}</span>
          </div>
          {cartSummary.saved > 0 && (
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#2D6A4F]">
              <TrendingUp className="w-4 h-4" />
              Ahorras {formatShortClp(cartSummary.saved)} vs supermercado
            </div>
          )}
        </div>

        <div className="text-xs text-[#1F2937]/75 space-y-1.5">
          <div className="flex items-center gap-1.5 font-semibold text-[#1B4332]">
            <CheckCircle2 className="w-4 h-4 text-[#2D6A4F]" />
            Cierre semanal: 72 h antes del despacho
          </div>
          <p>
            Pago retenido en garantía (Escrow) hasta confirmar retiro en San Fernando o Rancagua.
          </p>
        </div>

        <button
          type="button"
          onClick={onGoToOrders}
          className="w-full min-h-[48px] rounded-2xl bg-[#BC6C25] hover:opacity-95 text-white font-bold text-sm shadow-sm transition-opacity"
        >
          Ir a Pedidos &amp; Pago Escrow →
        </button>
      </aside>
    </div>
  );
}
