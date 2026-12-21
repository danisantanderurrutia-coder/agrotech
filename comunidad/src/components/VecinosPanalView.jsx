import React, { useEffect, useState } from 'react';
import {
  Hexagon,
  Save,
  X,
  Droplets,
  Flame,
  Handshake,
  Radio,
  CheckCircle2,
  Vote,
  FileText,
} from 'lucide-react';
import {
  MESA_SPRITES,
  PANAL_HEXES,
  VECINAL_ADVISORS,
} from '../data/mockData';
import {
  fetchCooperativeProjects,
  fetchNeighborNotes,
  saveNeighborNote,
} from '../data/apiBridge';

function axialToPixel(q, r, radius, cx, cy) {
  const x = cx + radius * Math.sqrt(3) * (q + r / 2);
  const y = cy + radius * 1.5 * r;
  return { x, y };
}

function hexPoints(cx, cy, r) {
  const pts = [];
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 180) * (30 + i * 60);
    pts.push(`${(cx + r * Math.cos(angle)).toFixed(1)},${(cy + r * Math.sin(angle)).toFixed(1)}`);
  }
  return pts.join(' ');
}

export default function VecinosPanalView({ territoryContext }) {
  const [selectedHexId, setSelectedHexId] = useState('NUCLEO');
  const [fluxFilter, setFluxFilter] = useState('all'); // all | water | fire | agreement
  const [activeModalId, setActiveModalId] = useState(null);
  const [notesByParcel, setNotesByParcel] = useState({});
  const [projects, setProjects] = useState([]);
  const [votesByProject, setVotesByProject] = useState({});
  const [actas, setActas] = useState([
    { date: '02 Dic 2026', title: 'Acuerdo Faja Cortafuegos 45 m y despacho conjunto a Acopio Rancagua' },
    { date: '18 Nov 2026', title: 'Turnos de riego Canal Matriz y enlace radial con 5 Comités APR' },
  ]);
  const [newActaText, setNewActaText] = useState('');
  const [saveToast, setSaveToast] = useState(false);

  // Formulario editable del hexágono seleccionado
  const [formState, setFormState] = useState({
    admin: '',
    cortafuego_status: '',
    agreements: '',
    radio_channel: '',
    notes: '',
  });

  useEffect(() => {
    fetchNeighborNotes().then((data) => {
      if (data && typeof data === 'object') setNotesByParcel(data);
    });
    fetchCooperativeProjects().then((list) => setProjects(list));
  }, []);

  const selectedHex =
    PANAL_HEXES.find((h) => h.id === selectedHexId) || PANAL_HEXES[0];

  useEffect(() => {
    const saved = notesByParcel[selectedHex.id] || {};
    setFormState({
      admin: saved.admin || (selectedHex.isCore && territoryContext?.activeFarm?.farmName) || selectedHex.name,
      cortafuego_status: saved.cortafuego_status || selectedHex.fireStatus,
      agreements: saved.agreements || selectedHex.agreement,
      radio_channel: saved.radio_channel || 'VHF Canal 4 · 148.350 MHz',
      notes: saved.notes || '',
    });
  }, [selectedHex, notesByParcel, territoryContext]);

  async function handleSaveHexNote(e) {
    e.preventDefault();
    setNotesByParcel((prev) => ({ ...prev, [selectedHex.id]: formState }));
    await saveNeighborNote(selectedHex.id, formState);
    setSaveToast(true);
    setTimeout(() => setSaveToast(false), 2500);
  }

  function handleVoteProject(projId) {
    setVotesByProject((prev) => ({
      ...prev,
      [projId]: (prev[projId] || 0) + 1,
    }));
  }

  function handleAddActa(e) {
    e.preventDefault();
    if (!newActaText.trim()) return;
    setActas((prev) => [
      { date: 'Hoy', title: newActaText.trim() },
      ...prev,
    ]);
    setNewActaText('');
  }

  const originX = 330;
  const originY = 215;
  const R = 48;

  return (
    <div className="space-y-6">
      {/* Banner Mesa Rural */}
      <section className="relative rounded-2xl overflow-hidden border border-[#1B4332]/20 shadow-sm">
        <div
          className="h-44 sm:h-52 bg-cover bg-center"
          style={{ backgroundImage: "url('./shared-assets/ui/vecinal_meeting_landing.jpg')" }}
        >
          <div className="h-full w-full bg-gradient-to-t from-[#1B4332]/95 via-[#1B4332]/65 to-[#1B4332]/30 p-5 sm:p-6 flex flex-col justify-end text-[#FAF8F5]">
            <span className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
              Comunidad &amp; Vecinos · 11 Hexágonos · 508 ha
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold mt-0.5">
              Mesa Rural &amp; El Panal Territorial
            </h2>
            <p className="text-xs sm:text-sm text-[#FAF8F5]/85 max-w-2xl">
              Coordinación vecinal integrada a BioMercado: acuerdos de colindancia, fajas cortafuegos, turnos de agua y gobernanza cooperativa.
            </p>
          </div>
        </div>
      </section>

      {/* Los 6 Sprites Interactivos de la Mesa Rural */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {MESA_SPRITES.map((sp) => (
          <button
            key={sp.id}
            type="button"
            onClick={() => setActiveModalId(sp.id)}
            className="text-left bg-white hover:bg-[#FAF8F5] rounded-2xl border border-[#1B4332]/15 hover:border-[#BC6C25] p-4 shadow-sm flex items-center gap-3.5 transition-colors"
          >
            <img
              src={sp.image}
              alt={sp.title}
              className="w-14 h-14 object-contain shrink-0"
            />
            <div>
              <h3 className="text-sm font-extrabold text-[#1B4332]">{sp.title}</h3>
              <p className="text-xs text-[#1F2937]/75 mt-0.5 leading-snug">
                {sp.subtitle}
              </p>
            </div>
          </button>
        ))}
      </section>

      {/* El Panal (SVG 11 Hexágonos) + Ficha Editable */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 bg-white rounded-2xl border border-[#1B4332]/15 p-5 shadow-sm space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-[#1B4332]">
              <Hexagon className="w-5 h-5" />
              <h3 className="text-base font-extrabold">
                El Panal · 11 Hexágonos Conectados
              </h3>
            </div>
            <div className="flex flex-wrap gap-1.5 text-xs">
              {[
                { id: 'all', label: 'Todos', icon: null },
                { id: 'water', label: 'Agua', icon: Droplets },
                { id: 'fire', label: 'Fuego', icon: Flame },
                { id: 'agreement', label: 'Acuerdos', icon: Handshake },
              ].map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFluxFilter(f.id)}
                  className={`px-2.5 py-1 rounded-xl font-bold border ${
                    fluxFilter === f.id
                      ? 'bg-[#1B4332] text-white border-[#1B4332]'
                      : 'bg-[#FAF8F5] text-[#1F2937] border-[#1B4332]/15'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-[#FAF8F5] rounded-2xl border border-[#1B4332]/10 p-2 overflow-hidden">
            <svg viewBox="0 0 660 440" className="w-full h-auto select-none">
              {/* Líneas de flujo desde el núcleo */}
              {PANAL_HEXES.filter((h) => !h.isCore).map((h) => {
                const pos = axialToPixel(h.q, h.r, R, originX, originY);
                const strokeColor =
                  fluxFilter === 'water'
                    ? '#0284c7'
                    : fluxFilter === 'fire'
                      ? '#d97706'
                      : fluxFilter === 'agreement'
                        ? '#2d6a4f'
                        : '#bc6c25';
                return (
                  <line
                    key={`flux-${h.id}`}
                    x1={originX}
                    y1={originY}
                    x2={pos.x}
                    y2={pos.y}
                    stroke={strokeColor}
                    strokeWidth={fluxFilter === 'all' ? 1.5 : 2.5}
                    strokeDasharray="4 4"
                    opacity={0.55}
                  />
                );
              })}

              {/* 11 Hexágonos */}
              {PANAL_HEXES.map((h) => {
                const { x, y } = axialToPixel(h.q, h.r, R, originX, originY);
                const isSelected = h.id === selectedHexId;
                const fill = h.isCore
                  ? '#1B4332'
                  : isSelected
                    ? '#BC6C25'
                    : '#FFFFFF';
                const textFill = h.isCore || isSelected ? '#FAF8F5' : '#1F2937';
                const displayName =
                  h.isCore && territoryContext?.activeFarm?.farmName
                    ? territoryContext.activeFarm.farmName
                    : h.name;

                return (
                  <g
                    key={h.id}
                    onClick={() => setSelectedHexId(h.id)}
                    className="cursor-pointer"
                  >
                    <polygon
                      points={hexPoints(x, y, R - 3)}
                      fill={fill}
                      stroke={isSelected ? '#D97706' : '#2D6A4F'}
                      strokeWidth={isSelected ? 3 : 1.5}
                    />
                    <text
                      x={x}
                      y={y - 4}
                      textAnchor="middle"
                      fill={textFill}
                      fontSize="10"
                      fontWeight="800"
                    >
                      {displayName.length > 15 ? displayName.slice(0, 14) + '…' : displayName}
                    </text>
                    <text
                      x={x}
                      y={y + 11}
                      textAnchor="middle"
                      fill={textFill}
                      fontSize="9"
                      opacity="0.85"
                    >
                      {h.areaHa} ha
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Ficha Editable del Hexágono (conectada a /api/notes) */}
        <form
          onSubmit={handleSaveHexNote}
          className="lg:col-span-5 bg-white rounded-2xl border border-[#1B4332]/15 p-5 shadow-sm space-y-3 text-xs"
        >
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[11px] font-bold uppercase text-[#BC6C25]">
                Ficha Predial Vecinal · {selectedHex.id}
              </span>
              <h3 className="text-base font-extrabold text-[#1B4332]">
                {selectedHex.name} ({selectedHex.areaHa} ha)
              </h3>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-[#2D6A4F]/15 text-[#1B4332] font-bold">
              {selectedHex.crop}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 bg-[#FAF8F5] rounded-xl p-3 border border-[#1B4332]/10">
            <div>
              <span className="text-[#1F2937]/65 block">Flujo Hídrico</span>
              <strong className="text-[#1B4332]">{selectedHex.waterFlow}</strong>
            </div>
            <div>
              <span className="text-[#1F2937]/65 block">Cortafuego</span>
              <strong className="text-[#BC6C25]">{selectedHex.fireStatus}</strong>
            </div>
          </div>

          <div>
            <label className="block font-bold mb-1">Titular / Administrador</label>
            <input
              type="text"
              value={formState.admin}
              onChange={(e) => setFormState({ ...formState, admin: e.target.value })}
              className="w-full min-h-[40px] px-3 rounded-xl bg-[#FAF8F5] border border-[#1B4332]/20"
            />
          </div>

          <div>
            <label className="block font-bold mb-1">Estado Faja Cortafuegos (45 m)</label>
            <input
              type="text"
              value={formState.cortafuego_status}
              onChange={(e) => setFormState({ ...formState, cortafuego_status: e.target.value })}
              className="w-full min-h-[40px] px-3 rounded-xl bg-[#FAF8F5] border border-[#1B4332]/20"
            />
          </div>

          <div>
            <label className="block font-bold mb-1">Acuerdo de Colindancia / Deslinde</label>
            <input
              type="text"
              value={formState.agreements}
              onChange={(e) => setFormState({ ...formState, agreements: e.target.value })}
              className="w-full min-h-[40px] px-3 rounded-xl bg-[#FAF8F5] border border-[#1B4332]/20"
            />
          </div>

          <div>
            <label className="block font-bold mb-1">Notas de coordinación</label>
            <textarea
              rows={2}
              value={formState.notes}
              onChange={(e) => setFormState({ ...formState, notes: e.target.value })}
              placeholder="Ej. Turno de riego, acceso de flete BioMercado, deslinde..."
              className="w-full p-2.5 rounded-xl bg-[#FAF8F5] border border-[#1B4332]/20"
            />
          </div>

          <button
            type="submit"
            className="w-full min-h-[44px] rounded-xl bg-[#1B4332] hover:bg-[#2D6A4F] text-white font-bold flex items-center justify-center gap-2"
          >
            <Save className="w-4 h-4" />
            Guardar Ficha Vecinal
          </button>

          {saveToast && (
            <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-900 font-bold flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" />
              Ficha guardada en /api/notes y respaldo local.
            </div>
          )}
        </form>
      </section>

      {/* Los 3 Asesores Vecinales */}
      <section className="bg-white rounded-2xl border border-[#1B4332]/15 p-5 shadow-sm space-y-3">
        <h3 className="text-base font-extrabold text-[#1B4332]">
          Consejo Vecinal (3 Asesores)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {VECINAL_ADVISORS.map((adv) => (
            <div
              key={adv.id}
              className="bg-[#FAF8F5] rounded-2xl p-4 border border-[#1B4332]/10 flex items-center gap-3.5"
            >
              <img
                src={adv.avatar}
                alt={adv.name}
                className="w-14 h-14 rounded-2xl object-cover border border-[#1B4332]/20 shrink-0"
              />
              <div>
                <div className="font-extrabold text-sm text-[#1F2937]">{adv.name}</div>
                <div className="text-[11px] font-bold text-[#BC6C25]">{adv.role}</div>
                <p className="text-xs text-[#1F2937]/75 mt-1 leading-snug">{adv.focus}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Modal de los 6 Herramientas de la Mesa Rural */}
      {activeModalId && (
        <div
          className="fixed inset-0 z-50 bg-[#1F2937]/60 flex items-center justify-center p-4"
          onClick={() => setActiveModalId(null)}
        >
          <div
            className="bg-[#FAF8F5] w-full max-w-xl rounded-2xl border border-[#1B4332]/20 shadow-xl p-5 space-y-4 max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#1B4332]/10 pb-3">
              <h3 className="text-lg font-extrabold text-[#1B4332]">
                {MESA_SPRITES.find((s) => s.id === activeModalId)?.title}
              </h3>
              <button
                type="button"
                onClick={() => setActiveModalId(null)}
                className="w-9 h-9 rounded-full bg-white border border-[#1B4332]/15 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {activeModalId === 'balanza' && (
              <div className="space-y-2.5 text-xs">
                <p className="text-[#1F2937]/80">
                  Priorización comunitaria de obras y proyectos cooperativos del sector:
                </p>
                {projects.map((p) => (
                  <div
                    key={p.id}
                    className="bg-white rounded-xl p-3 border border-[#1B4332]/15 flex items-center justify-between gap-3"
                  >
                    <div>
                      <div className="font-extrabold text-[#1F2937]">{p.name || p.title}</div>
                      <div className="text-[#2D6A4F] font-semibold">{p.status || 'Activo'}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleVoteProject(p.id)}
                      className="px-3 py-2 rounded-xl bg-[#1B4332] text-white font-bold inline-flex items-center gap-1.5"
                    >
                      <Vote className="w-3.5 h-3.5" />
                      Votar ({(p.votes || 0) + (votesByProject[p.id] || 0)})
                    </button>
                  </div>
                ))}
              </div>
            )}

            {activeModalId === 'maletin' && (
              <div className="space-y-2 text-xs">
                <p className="font-bold text-[#BC6C25]">
                  Protocolo Faja Cortafuegos 45 m y Alerta Viento Puelche:
                </p>
                {PANAL_HEXES.slice(0, 6).map((h) => (
                  <div
                    key={h.id}
                    className="bg-white rounded-xl p-3 border border-[#1B4332]/10 flex justify-between"
                  >
                    <strong>{h.name}</strong>
                    <span className="font-bold text-[#1B4332]">{h.fireStatus}</span>
                  </div>
                ))}
              </div>
            )}

            {activeModalId === 'radio' && (
              <div className="space-y-2.5 text-xs">
                <div className="bg-white rounded-xl p-3.5 border border-[#1B4332]/15 flex items-center gap-3">
                  <Radio className="w-5 h-5 text-[#BC6C25]" />
                  <div>
                    <div className="font-extrabold text-[#1B4332]">
                      Frecuencia Comunal VHF · Canal 4 (148.350 MHz)
                    </div>
                    <div className="text-[#1F2937]/75">
                      Enlace directo con los 5 comités de Agua Potable Rural (APR) y coordinación de despachos.
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeModalId === 'fogata' && (
              <div className="space-y-3 text-xs">
                <form onSubmit={handleAddActa} className="flex gap-2">
                  <input
                    type="text"
                    value={newActaText}
                    onChange={(e) => setNewActaText(e.target.value)}
                    placeholder="Registrar nuevo acuerdo de asamblea..."
                    className="flex-1 min-h-[40px] px-3 rounded-xl bg-white border border-[#1B4332]/20"
                  />
                  <button
                    type="submit"
                    className="px-3.5 rounded-xl bg-[#1B4332] text-white font-bold"
                  >
                    Anotar
                  </button>
                </form>
                <div className="space-y-2">
                  {actas.map((a, idx) => (
                    <div
                      key={idx}
                      className="bg-white rounded-xl p-3 border border-[#1B4332]/10 flex items-start gap-2"
                    >
                      <FileText className="w-4 h-4 text-[#BC6C25] shrink-0 mt-0.5" />
                      <div>
                        <div className="font-bold text-[#1B4332]">{a.date}</div>
                        <div>{a.title}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {(activeModalId === 'panal' || activeModalId === 'pactos') && (
              <div className="text-xs space-y-2">
                <p className="text-[#1F2937]/80">
                  Haz clic en cualquiera de los <strong>11 hexágonos</strong> de El Panal en esta misma pantalla para inspeccionar y editar su ficha de colindancia, cortafuegos y acuerdos en tiempo real.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveModalId(null)}
                  className="w-full min-h-[42px] rounded-xl bg-[#1B4332] text-white font-bold"
                >
                  Ir a El Panal interactivo
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
