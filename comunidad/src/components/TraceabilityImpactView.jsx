import React, { useState } from 'react';
import {
  QrCode,
  MapPin,
  Calendar,
  Award,
  Leaf,
  Printer,
  Camera,
  CheckCircle2,
  Star,
} from 'lucide-react';
import { IMPACT_BASELINE, RUBRIC_LEVELS } from '../data/mockData';

function SimpleQrSvg({ code }) {
  // Matriz determinística simple para representar un QR legible y limpio en pantalla e impresión
  const cells = [];
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      const isCorner =
        (r < 3 && c < 3) || (r < 3 && c > 5) || (r > 5 && c < 3);
      const charCode = code.charCodeAt((r * 9 + c) % code.length) || 65;
      const filled = isCorner || (charCode + r * 3 + c * 5) % 2 === 0;
      if (filled) {
        cells.push(
          <rect
            key={`${r}-${c}`}
            x={c * 10 + 5}
            y={r * 10 + 5}
            width="8"
            height="8"
            rx="1.5"
            fill="#1B4332"
          />
        );
      }
    }
  }
  return (
    <svg
      viewBox="0 0 100 100"
      className="w-28 h-28 bg-white rounded-xl border border-[#1B4332]/20 p-1 shrink-0"
      aria-label={`Código QR ${code}`}
    >
      {cells}
    </svg>
  );
}

export default function TraceabilityImpactView({
  role,
  orders,
  producers,
  selectedQrId,
  onSelectQrId,
  onUpdateProducerRubric,
}) {
  const [npsScore, setNpsScore] = useState(9);
  const [repurchaseIntent, setRepurchaseIntent] = useState('Sí, todas las semanas');
  const [surveySent, setSurveySent] = useState(false);

  // Estado formulario auditoría en terreno (Coordinador)
  const [auditProducerId, setAuditProducerId] = useState(producers[0]?.id || 'prod-rosa');
  const [auditLevel, setAuditLevel] = useState(4);
  const [auditNote, setAuditNote] = useState('Suelo con cobertura viva, riego por goteo operativo.');
  const [auditSaved, setAuditSaved] = useState(false);

  const activeOrder =
    orders.find((o) => o.qrCodeId === selectedQrId) || orders[0];
  const activeProducer =
    producers.find((p) => p.id === activeOrder?.producerId) || producers[0];
  const rubric = RUBRIC_LEVELS[activeProducer.rubricLevel];

  // Cálculos IPCC 2019: 320 km ida y vuelta evitados por ciclo * 0.25 kg CO2/km
  const totalCycles = IMPACT_BASELINE.completedCycles + orders.length;
  const kmAvoided = totalCycles * IMPACT_BASELINE.kmPerVegaCycle;
  const co2AvoidedKg = Math.round(kmAvoided * IMPACT_BASELINE.co2FactorKgPerKm);
  const co2AvoidedTons = (co2AvoidedKg / 1000).toFixed(2);

  function handleSaveAudit(e) {
    e.preventDefault();
    onUpdateProducerRubric(auditProducerId, Number(auditLevel));
    setAuditSaved(true);
    setTimeout(() => setAuditSaved(false), 3000);
  }

  return (
    <div className="space-y-6">
      {/* Panel Automatizado de Impacto Ambiental */}
      <section className="bg-[#1B4332] text-[#FAF8F5] rounded-2xl p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#FAF8F5]/80">
              <Leaf className="w-4 h-4 text-emerald-300" />
              Panel Automatizado de Impacto · Benchmark La Vega (320 km) &amp; IPCC 2019
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold mt-1">
              Circuito Corto Agroecológico O’Higgins
            </h2>
          </div>
          <span className="text-xs font-bold px-3 py-1.5 rounded-full bg-white/15 self-start">
            Factor: 0,25 kg CO₂ / km
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 tabular-nums">
          <div className="bg-white/10 rounded-2xl p-4 border border-white/10">
            <div className="text-xs text-[#FAF8F5]/80">Kilómetros evitados a La Vega</div>
            <div className="text-2xl font-black mt-1">
              {kmAvoided.toLocaleString('es-CL')} km
            </div>
            <div className="text-[11px] text-emerald-200 mt-0.5">
              {totalCycles} ciclos × 320 km ida/vuelta
            </div>
          </div>

          <div className="bg-white/10 rounded-2xl p-4 border border-white/10">
            <div className="text-xs text-[#FAF8F5]/80">Emisiones CO₂ evitadas</div>
            <div className="text-2xl font-black mt-1">
              {co2AvoidedTons} t CO₂
            </div>
            <div className="text-[11px] text-emerald-200 mt-0.5">
              {co2AvoidedKg.toLocaleString('es-CL')} kg CO₂e (IPCC 2019)
            </div>
          </div>

          <div className="bg-white/10 rounded-2xl p-4 border border-white/10">
            <div className="text-xs text-[#FAF8F5]/80">Reducción de merma</div>
            <div className="text-2xl font-black mt-1">
              {IMPACT_BASELINE.avgWasteReductionPct}%
            </div>
            <div className="text-[11px] text-emerald-200 mt-0.5">
              Cosecha comprometida 72 h antes
            </div>
          </div>

          <div className="bg-white/10 rounded-2xl p-4 border border-white/10">
            <div className="text-xs text-[#FAF8F5]/80">Ahorro promedio comprador</div>
            <div className="text-2xl font-black mt-1">
              {IMPACT_BASELINE.avgBuyerSavingsPct}%
            </div>
            <div className="text-[11px] text-emerald-200 mt-0.5">
              {IMPACT_BASELINE.womenProducersPct}% agricultoras mujeres
            </div>
          </div>
        </div>
      </section>

      {/* Landing Pública del QR Predio-Canasta (Sin login) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 bg-white rounded-2xl border border-[#1B4332]/15 p-5 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-[#1B4332]">
              <QrCode className="w-5 h-5" />
              <h3 className="text-lg font-extrabold">
                Landing Pública QR Predio-Canasta (Sin Login)
              </h3>
            </div>
            <select
              aria-label="Simular escaneo de código QR"
              value={activeOrder?.qrCodeId}
              onChange={(e) => {
                onSelectQrId(e.target.value);
                setSurveySent(false);
              }}
              className="min-h-[40px] px-3 py-1.5 rounded-xl bg-[#FAF8F5] border border-[#1B4332]/20 text-xs font-bold text-[#1F2937]"
            >
              {orders.map((o) => (
                <option key={o.qrCodeId} value={o.qrCodeId}>
                  Escanear {o.qrCodeId} ({o.commune})
                </option>
              ))}
            </select>
          </div>

          <div className="rounded-2xl overflow-hidden border border-[#1B4332]/15 bg-[#FAF8F5]">
            <div className="relative h-48 sm:h-56">
              <img
                src={activeProducer.image}
                alt={activeProducer.photoLabel}
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-2 left-2 right-2 bg-[#1F2937]/85 text-white text-[11px] px-3 py-1.5 rounded-xl flex items-center justify-between gap-2">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                  {activeProducer.photoLabel}
                </span>
                <span className="tabular-nums opacity-85 hidden sm:inline">
                  GPS: {activeProducer.coords}
                </span>
              </div>
            </div>

            <div className="p-4 sm:p-5 space-y-3">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h4 className="text-lg font-extrabold text-[#1B4332]">
                    {activeProducer.farmName} · {activeProducer.name}
                  </h4>
                  <p className="text-xs font-semibold text-[#1F2937]/75">
                    {activeProducer.commune}, {activeProducer.province} · {activeProducer.cooperative}
                  </p>
                </div>
                <span
                  className={`text-xs font-bold px-3 py-1 rounded-full border inline-flex items-center gap-1.5 ${rubric.badgeClass}`}
                >
                  <Award className="w-3.5 h-3.5" />
                  {rubric.name}
                </span>
              </div>

              <p className="text-sm text-[#1F2937] leading-relaxed">
                {activeProducer.story}
              </p>

              <div className="flex flex-wrap items-center gap-4 text-xs font-bold text-[#2D6A4F] pt-1">
                <span className="inline-flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  Cosecha exacta: {activeOrder?.harvestDate}
                </span>
                <span>Canasta: {activeOrder?.qrCodeId}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Micro-encuesta NPS + Sub-vista Coordinador */}
        <div className="lg:col-span-5 space-y-5">
          {/* Micro-encuesta post-compra NPS */}
          <div className="bg-white rounded-2xl border border-[#1B4332]/15 p-5 shadow-sm space-y-3">
            <div className="flex items-center gap-2 text-[#BC6C25]">
              <Star className="w-5 h-5" />
              <h3 className="text-base font-extrabold text-[#1F2937]">
                Encuesta Rápida Post-Compra (NPS)
              </h3>
            </div>
            <p className="text-xs text-[#1F2937]/75">
              ¿Qué tan probable es que recomiendes esta canasta de {activeProducer.farmName} (0 a 10)?
            </p>

            <div className="grid grid-cols-6 gap-1.5">
              {[5, 6, 7, 8, 9, 10].map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setNpsScore(val)}
                  className={`min-h-[42px] rounded-xl font-bold text-sm border tabular-nums ${
                    npsScore === val
                      ? 'bg-[#1B4332] text-white border-[#1B4332]'
                      : 'bg-[#FAF8F5] text-[#1F2937] border-[#1B4332]/15'
                  }`}
                >
                  {val}
                </button>
              ))}
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-bold text-[#1F2937]">
                ¿Volverías a comprar la próxima semana?
              </label>
              <select
                value={repurchaseIntent}
                onChange={(e) => setRepurchaseIntent(e.target.value)}
                className="w-full min-h-[42px] px-3 rounded-xl bg-[#FAF8F5] border border-[#1B4332]/20 text-xs font-bold"
              >
                <option>Sí, todas las semanas</option>
                <option>Sí, cada 15 días</option>
                <option>Por ahora solo ocasional</option>
              </select>
            </div>

            {surveySent ? (
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-900 text-xs font-bold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                ¡Gracias! Tu evaluación NPS ({npsScore}/10) quedó asociada al predio.
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setSurveySent(true)}
                className="w-full min-h-[44px] rounded-xl bg-[#BC6C25] text-white text-xs font-bold hover:opacity-95"
              >
                Enviar Evaluación Rápida
              </button>
            )}
          </div>

          {/* Sub-vista Coordinador: Verificación Predial + Etiqueta QR */}
          <div className="bg-white rounded-2xl border border-[#1B4332]/15 p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base font-extrabold text-[#1B4332]">
                {role === 'coordinator'
                  ? 'Auditoría Predial en Terreno & Etiqueta QR'
                  : 'Etiqueta QR de Canasta & Auditoría'}
              </h3>
              <button
                type="button"
                onClick={() => window.print()}
                className="px-3 py-1.5 rounded-xl bg-[#FAF8F5] border border-[#1B4332]/20 text-xs font-bold text-[#1B4332] inline-flex items-center gap-1.5 no-print"
              >
                <Printer className="w-3.5 h-3.5" />
                Imprimir QR
              </button>
            </div>

            {/* Etiqueta imprimible */}
            <div className="bg-[#FAF8F5] rounded-2xl p-3.5 border border-dashed border-[#1B4332]/35 flex items-center gap-3.5">
              <SimpleQrSvg code={activeOrder?.qrCodeId || 'QR-EH-2026-081'} />
              <div className="text-xs space-y-1">
                <div className="font-black text-[#1B4332] text-sm">
                  {activeOrder?.qrCodeId}
                </div>
                <div className="font-bold text-[#1F2937]">{activeProducer.farmName}</div>
                <div className="text-[#1F2937]/75">
                  {activeProducer.commune} · {rubric.short}
                </div>
                <div className="text-[11px] font-semibold text-[#2D6A4F]">
                  Cosecha: {activeOrder?.harvestDate}
                </div>
              </div>
            </div>

            {role === 'coordinator' && (
              <form onSubmit={handleSaveAudit} className="space-y-2.5 pt-2 border-t border-[#1B4332]/10 text-xs">
                <div className="font-bold text-[#1B4332] flex items-center gap-1.5">
                  <Camera className="w-4 h-4" />
                  Verificación Predial Rápida (Móvil)
                </div>
                <select
                  value={auditProducerId}
                  onChange={(e) => setAuditProducerId(e.target.value)}
                  className="w-full min-h-[40px] px-3 rounded-xl bg-[#FAF8F5] border border-[#1B4332]/20 font-semibold"
                >
                  {producers.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.farmName} ({p.name})
                    </option>
                  ))}
                </select>
                <select
                  value={auditLevel}
                  onChange={(e) => setAuditLevel(Number(e.target.value))}
                  className="w-full min-h-[40px] px-3 rounded-xl bg-[#FAF8F5] border border-[#1B4332]/20 font-semibold"
                >
                  <option value={1}>Nivel 1 · En Transición Inicial</option>
                  <option value={2}>Nivel 2 · Manejo Conservacionista</option>
                  <option value={3}>Nivel 3 · Agroecología Validada</option>
                  <option value={4}>Nivel 4 · Regenerativo Cooperativo</option>
                </select>
                <input
                  type="text"
                  value={auditNote}
                  onChange={(e) => setAuditNote(e.target.value)}
                  placeholder="Observación en terreno + georreferencia"
                  className="w-full min-h-[40px] px-3 rounded-xl bg-[#FAF8F5] border border-[#1B4332]/20"
                />
                <button
                  type="submit"
                  className="w-full min-h-[42px] rounded-xl bg-[#1B4332] text-white font-bold"
                >
                  Guardar Verificación Predial
                </button>
                {auditSaved && (
                  <div className="text-emerald-800 font-bold">
                    ✓ Nivel de rúbrica actualizado en tiempo real.
                  </div>
                )}
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
