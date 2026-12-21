import React, { useMemo, useState } from 'react';
import {
  ShieldCheck,
  CreditCard,
  CheckCircle2,
  Truck,
  PackageCheck,
  Clock,
  Sparkles,
} from 'lucide-react';
import { COLLECTIVE_BASKETS_PRESETS, PICKUP_HUBS } from '../data/mockData';
import { formatShortClp } from '../utils/formatters';

export default function OrdersEscrowView({
  role,
  products,
  producers,
  cart,
  onApplyPresetBasket,
  onClearCart,
  orders,
  onCreateOrder,
  onReleaseEscrow,
  onOpenQr,
}) {
  const [paymentMethod, setPaymentMethod] = useState('Webpay Plus');
  const [selectedHub, setSelectedHub] = useState('rancagua');
  const [buyerGroupName, setBuyerGroupName] = useState('Grupo Compra Machalí (14 hogares)');
  const [checkoutSuccess, setCheckoutSuccess] = useState(null);

  const cartLines = useMemo(() => {
    return Object.entries(cart)
      .filter(([, qty]) => qty > 0)
      .map(([skuId, qty]) => {
        const sku = products.find((p) => p.id === skuId);
        if (!sku) return null;
        return { sku, qty, subtotal: sku.producerPriceClp * qty };
      })
      .filter(Boolean);
  }, [cart, products]);

  const cartTotal = cartLines.reduce((s, l) => s + l.subtotal, 0);
  const platformFee = Math.round(cartTotal * 0.1);
  const producerNet = cartTotal - platformFee;

  function handleCheckout() {
    if (cartLines.length === 0) return;
    const firstSku = cartLines[0].sku;
    const totalKg = cartLines.reduce((s, l) => s + l.qty, 0);
    const newOrder = {
      id: `ORD-2026-0${orders.length + 84}`,
      buyerName: buyerGroupName || 'Grupo Colectivo O’Higgins',
      commune: selectedHub === 'san-fernando' ? 'San Fernando' : 'Rancagua',
      hubId: selectedHub,
      paymentMethod,
      escrowStatus: 'Retenido en garantía (Escrow)',
      totalClp: cartTotal,
      platformFeeClp: platformFee,
      producerNetClp: producerNet,
      requestedKg: totalKg,
      confirmedKg: totalKg,
      deliveryWindow:
        selectedHub === 'san-fernando' ? 'Jueves 09:00 – 13:00' : 'Jueves 10:30 – 15:30',
      qrCodeId: `QR-EH-2026-0${orders.length + 84}`,
      producerId: firstSku.producerId,
      harvestDate: '2026-12-09',
    };
    onCreateOrder(newOrder);
    onClearCart();
    setCheckoutSuccess(newOrder);
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // VISTA PRODUCTOR: COSECHA COMPROMETIDA
  // ═══════════════════════════════════════════════════════════════════════════
  if (role === 'producer') {
    const activeProducer = producers[0];
    const mySkus = products.filter((p) => p.producerId === activeProducer.id);
    const totalCommitted = mySkus.reduce((s, p) => s + p.committedQty, 0);
    const totalCommittedNet = mySkus.reduce(
      (s, p) => s + Math.round(p.committedQty * p.producerPriceClp * 0.9),
      0
    );

    return (
      <div className="space-y-5">
        <section className="bg-white rounded-2xl border border-[#1B4332]/15 p-5 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#2D6A4F]">
                Certeza de Venta Antes de Cosechar
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#1B4332] mt-0.5">
                Cosecha Comprometida · {activeProducer.farmName}
              </h2>
              <p className="text-sm text-[#1F2937]/75">
                Pedidos ya pagados y retenidos en garantía (Escrow). Reduce tu merma entre 10% y 15%.
              </p>
            </div>
            <div className="bg-[#1B4332] text-[#FAF8F5] rounded-2xl px-4 py-3 tabular-nums">
              <div className="text-[11px] uppercase opacity-80">Total asegurado</div>
              <div className="text-xl font-black">{formatShortClp(totalCommittedNet)}</div>
              <div className="text-[11px] opacity-85">{totalCommitted} kg/unid comprometidos</div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {mySkus.map((sku) => (
              <div
                key={sku.id}
                className="bg-[#FAF8F5] rounded-2xl p-4 border border-[#1B4332]/15 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{sku.emoji}</span>
                  <div>
                    <div className="font-extrabold text-[#1F2937]">{sku.name}</div>
                    <div className="text-xs text-[#2D6A4F] font-semibold">
                      Cosechar {sku.harvestDay} · Entregar en Acopio Rancagua
                    </div>
                  </div>
                </div>
                <div className="text-right tabular-nums">
                  <div className="text-lg font-black text-[#1B4332]">
                    {sku.committedQty} {sku.unit}
                  </div>
                  <div className="text-xs font-bold text-[#BC6C25]">
                    {formatShortClp(sku.committedQty * sku.producerPriceClp * 0.9)} neto
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // VISTA COORDINADOR: CONSOLA DE CONSOLIDACIÓN Y FILL-RATE
  // ═══════════════════════════════════════════════════════════════════════════
  if (role === 'coordinator') {
    const totalReq = orders.reduce((s, o) => s + o.requestedKg, 0);
    const totalConf = orders.reduce((s, o) => s + o.confirmedKg, 0);
    const fillRate = totalReq > 0 ? Math.round((totalConf / totalReq) * 1000) / 10 : 100;

    return (
      <div className="space-y-5">
        <section className="bg-white rounded-2xl border border-[#1B4332]/15 p-5 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <h2 className="text-xl font-extrabold text-[#1B4332]">
                Consola de Consolidación &amp; Escrow Territorial
              </h2>
              <p className="text-sm text-[#1F2937]/75">
                Monitoreo de fill-rate (meta ≥ 90%), asignación a acopios y liberación de pagos.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="px-4 py-2.5 rounded-2xl bg-[#2D6A4F]/15 border border-[#2D6A4F]/30 tabular-nums">
                <div className="text-[11px] font-bold text-[#1B4332]">Fill-Rate Regional</div>
                <div className="text-xl font-black text-[#1B4332]">{fillRate}%</div>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            {orders.map((ord) => {
              const hub = PICKUP_HUBS.find((h) => h.id === ord.hubId);
              const released = ord.escrowStatus.includes('Liberado');
              return (
                <div
                  key={ord.id}
                  className="bg-[#FAF8F5] rounded-2xl p-4 border border-[#1B4332]/15 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-[#1B4332] text-white">
                        {ord.id}
                      </span>
                      <span className="font-extrabold text-[#1F2937]">{ord.buyerName}</span>
                      <span
                        className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                          released
                            ? 'bg-emerald-100 text-emerald-900'
                            : 'bg-amber-100 text-amber-900'
                        }`}
                      >
                        {ord.escrowStatus}
                      </span>
                    </div>
                    <div className="text-xs text-[#1F2937]/75 flex flex-wrap gap-3">
                      <span>📍 {hub?.name}</span>
                      <span>💳 {ord.paymentMethod}</span>
                      <span className="tabular-nums">
                        📦 {ord.confirmedKg}/{ord.requestedKg} kg
                      </span>
                      <span className="tabular-nums font-bold text-[#1B4332]">
                        Productor: {formatShortClp(ord.producerNetClp)} (Fee 10%: {formatShortClp(ord.platformFeeClp)})
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenQr(ord.qrCodeId)}
                      className="min-h-[42px] px-3.5 py-2 rounded-xl bg-white border border-[#1B4332]/25 text-[#1B4332] text-xs font-bold hover:bg-[#1B4332]/10"
                    >
                      Ver QR {ord.qrCodeId}
                    </button>
                    {!released && (
                      <button
                        type="button"
                        onClick={() => onReleaseEscrow(ord.id)}
                        className="min-h-[42px] px-4 py-2 rounded-xl bg-[#2D6A4F] hover:bg-[#1B4332] text-white text-xs font-bold flex items-center gap-1.5"
                      >
                        <PackageCheck className="w-4 h-4" />
                        Confirmar Entrega y Liberar Escrow
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    );
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // VISTA COMPRADOR: ARMADOR DE CANASTA COLECTIVA + CHECKOUT ESCROW
  // ═══════════════════════════════════════════════════════════════════════════
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-7 space-y-5">
        {/* Canastas Colectivas Pre-armadas */}
        <section className="bg-white rounded-2xl border border-[#1B4332]/15 p-5 shadow-sm space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-xl font-extrabold text-[#1B4332]">
                Pedidos Anticipados &amp; Compra Colectiva
              </h2>
              <p className="text-xs sm:text-sm text-[#1F2937]/75">
                Ticket promedio $30.000 CLP · Cierre de pedidos 72 h antes del despacho.
              </p>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-bold px-3 py-1 rounded-full bg-amber-100 text-amber-900">
              <Clock className="w-3.5 h-3.5" /> Cierra Miércoles 18:00
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            {COLLECTIVE_BASKETS_PRESETS.map((preset) => (
              <div
                key={preset.id}
                className="bg-[#FAF8F5] rounded-2xl p-4 border border-[#1B4332]/15 flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="text-xs font-bold text-[#BC6C25]">{preset.targetGroup}</div>
                  <h3 className="text-sm font-extrabold text-[#1F2937] mt-0.5">{preset.name}</h3>
                  <div className="mt-2 flex items-baseline gap-2 tabular-nums">
                    <span className="text-lg font-black text-[#1B4332]">
                      {formatShortClp(preset.priceClp)}
                    </span>
                    <span className="text-xs line-through text-[#1F2937]/60">
                      {formatShortClp(preset.supermarketRefClp)}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onApplyPresetBasket(preset.items)}
                  className="min-h-[44px] w-full rounded-xl bg-[#1B4332] hover:bg-[#2D6A4F] text-white text-xs font-bold flex items-center justify-center gap-1.5"
                >
                  <Sparkles className="w-4 h-4" />
                  Cargar Canasta Colectiva
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Pedidos recientes del grupo */}
        <section className="bg-white rounded-2xl border border-[#1B4332]/15 p-5 shadow-sm space-y-3">
          <h3 className="text-base font-extrabold text-[#1B4332]">
            Mis Pedidos con Pago Condicionado (Escrow)
          </h3>
          <div className="space-y-2.5">
            {orders.map((ord) => (
              <div
                key={ord.id}
                className="bg-[#FAF8F5] rounded-2xl p-3.5 border border-[#1B4332]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div>
                  <div className="font-bold text-sm text-[#1F2937]">
                    {ord.id} · {ord.buyerName}
                  </div>
                  <div className="text-xs text-[#1F2937]/75">
                    {ord.paymentMethod} · {ord.deliveryWindow} ·{' '}
                    <strong className="text-[#2D6A4F]">{ord.escrowStatus}</strong>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-sm text-[#1B4332] tabular-nums">
                    {formatShortClp(ord.totalClp)}
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenQr(ord.qrCodeId)}
                    className="px-3 py-1.5 rounded-xl bg-white border border-[#1B4332]/20 text-xs font-bold text-[#1B4332]"
                  >
                    QR Trazabilidad
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Checkout Escrow */}
      <aside className="lg:col-span-5 bg-white rounded-2xl border border-[#1B4332]/15 p-5 shadow-sm space-y-4">
        <div className="flex items-center gap-2 text-[#1B4332]">
          <ShieldCheck className="w-5 h-5 text-[#2D6A4F]" />
          <h3 className="text-base font-extrabold">Checkout &amp; Garantía Escrow</h3>
        </div>

        {checkoutSuccess && (
          <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-300 text-emerald-950 text-xs space-y-1">
            <div className="font-extrabold flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-700" />
              Pedido {checkoutSuccess.id} confirmado en Escrow
            </div>
            <div>
              Pago retenido en garantía ({checkoutSuccess.paymentMethod}). Se libera al productor al
              confirmar entrega en {checkoutSuccess.commune}.
            </div>
          </div>
        )}

        <div className="space-y-3 text-xs">
          <div>
            <label className="block font-bold text-[#1F2937] mb-1">
              Grupo de compra / Institución
            </label>
            <input
              type="text"
              value={buyerGroupName}
              onChange={(e) => setBuyerGroupName(e.target.value)}
              className="w-full min-h-[42px] px-3 rounded-xl bg-[#FAF8F5] border border-[#1B4332]/20 text-sm text-[#1F2937]"
            />
          </div>

          <div>
            <label className="block font-bold text-[#1F2937] mb-1">Punto de retiro</label>
            <div className="grid grid-cols-2 gap-2">
              {PICKUP_HUBS.map((hub) => (
                <button
                  key={hub.id}
                  type="button"
                  onClick={() => setSelectedHub(hub.id)}
                  className={`min-h-[44px] px-3 py-2 rounded-xl border text-left font-bold ${
                    selectedHub === hub.id
                      ? 'bg-[#1B4332] text-white border-[#1B4332]'
                      : 'bg-[#FAF8F5] text-[#1F2937] border-[#1B4332]/15'
                  }`}
                >
                  <div className="text-xs">{hub.name}</div>
                  <div className="text-[10px] opacity-80">{hub.province}</div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block font-bold text-[#1F2937] mb-1">Medio de pago</label>
            <div className="grid grid-cols-3 gap-2">
              {['Webpay Plus', 'Mercado Pago', 'Transferencia'].map((method) => (
                <button
                  key={method}
                  type="button"
                  onClick={() => setPaymentMethod(method)}
                  className={`min-h-[44px] px-2 py-2 rounded-xl border text-xs font-bold flex items-center justify-center gap-1 ${
                    paymentMethod === method
                      ? 'bg-[#BC6C25] text-white border-[#BC6C25]'
                      : 'bg-[#FAF8F5] text-[#1F2937] border-[#1B4332]/15'
                  }`}
                >
                  <CreditCard className="w-3.5 h-3.5 shrink-0" />
                  <span>{method}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Detalle Canasta */}
        <div className="bg-[#FAF8F5] rounded-2xl p-4 border border-[#1B4332]/10 space-y-2 text-xs tabular-nums">
          {cartLines.length === 0 ? (
            <div className="text-[#1F2937]/70">
              Agrega productos del catálogo o carga una canasta colectiva.
            </div>
          ) : (
            cartLines.map(({ sku, qty, subtotal }) => (
              <div key={sku.id} className="flex justify-between">
                <span>
                  {sku.emoji} {sku.name} × {qty}
                </span>
                <strong>{formatShortClp(subtotal)}</strong>
              </div>
            ))
          )}
          <div className="pt-2 border-t border-[#1B4332]/15 space-y-1">
            <div className="flex justify-between text-[#1F2937]/75">
              <span>Neto directo productor (90%)</span>
              <span>{formatShortClp(producerNet)}</span>
            </div>
            <div className="flex justify-between text-[#1F2937]/75">
              <span>Comisión plataforma BioMercado (10%)</span>
              <span>{formatShortClp(platformFee)}</span>
            </div>
            <div className="flex justify-between text-base font-black text-[#1B4332] pt-1">
              <span>Total retenido en Escrow</span>
              <span>{formatShortClp(cartTotal)}</span>
            </div>
          </div>
        </div>

        <button
          type="button"
          disabled={cartLines.length === 0}
          onClick={handleCheckout}
          className="w-full min-h-[48px] rounded-2xl bg-[#1B4332] hover:bg-[#2D6A4F] disabled:opacity-40 text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors"
        >
          <Truck className="w-4 h-4" />
          Pagar con Garantía Escrow
        </button>
      </aside>
    </div>
  );
}
