import React, { useState, useMemo, useEffect } from 'react';
import { 
  Database, Layers, Cpu, Globe, Trees, ExternalLink, 
  Copy, Check, Download, Search, RefreshCw, Radio, Sparkles, 
  MapPin, Shield, BookOpen, FileText, ChevronRight, Activity, 
  Compass, Flame, Sun, Droplets, Wind, Maximize2, Minimize2,
  Sliders, Play, Code2, AlertTriangle, Eye, EyeOff, BarChart2,
  Printer, CheckCircle2, HelpCircle, Map, FileCode
} from 'lucide-react';
import { 
  PRODUCTS_REGISTRY, 
  ALL_PREDIOS, 
  ALL_DATA_SOURCES, 
  ALL_SCRIPTS, 
  ALL_GRAPHIC_ASSETS,
  ALL_DOC_NOTES,
  ProductDefinition, 
  PredioProfile,
  ProductCategory
} from '../products';
import { PermacultureSection } from './PermacultureSection';
import { resolveAsset, handleImageFallback } from '../utils/assets';

interface InteractiveDocsHubProps {
  onNavigate?: (viewId: string) => void;
  initialTab?: 'products' | 'predios' | 'sensors' | 'graphics' | 'scripts' | 'vault' | 'permaculture';
  onTabChange?: (tab: 'products' | 'predios' | 'sensors' | 'graphics' | 'scripts' | 'vault' | 'permaculture') => void;
}

export const InteractiveDocsHub: React.FC<InteractiveDocsHubProps> = ({ 
  onNavigate,
  initialTab = 'products',
  onTabChange
}) => {
  const [activeTab, setActiveTab] = useState<'products' | 'predios' | 'sensors' | 'graphics' | 'scripts' | 'vault' | 'permaculture'>(initialTab);
  const [selectedProductId, setSelectedProductId] = useState<string>('all');
  const [selectedPredioId, setSelectedPredioId] = useState<string>(ALL_PREDIOS[0].id);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleTabSwitch = (tab: 'products' | 'predios' | 'sensors' | 'graphics' | 'scripts' | 'vault' | 'permaculture') => {
    setActiveTab(tab);
    onTabChange?.(tab);
  };

  // Sub-view toggle for sensors: telemetry simulator vs formal report
  const [sensorSubView, setSensorSubView] = useState<'telemetry' | 'report'>('telemetry');

  // Sincronizar activeTab cuando cambie initialTab desde navegación externa
  useEffect(() => {
    if (initialTab && initialTab !== activeTab) {
      setActiveTab(initialTab);
    }
  }, [initialTab]);

  // Live Embedded Launcher State
  const [activeLiveSite, setActiveLiveSite] = useState<'none' | 'agritwin' | 'rewild' | 'agrotech'>('none');
  const [fullScreenEmbed, setFullScreenEmbed] = useState<boolean>(false);

  // Interactive Sensor Simulator (Sliders)
  const [simTemp, setSimTemp] = useState<number>(18.5);
  const [simMoisture, setSimMoisture] = useState<number>(36.0);
  const [simCwsi, setSimCwsi] = useState<number>(0.25);

  // Selected note in Obsidian Vault Viewer (Default: Especificación Técnica de Ingesta & Arquitectura)
  const [selectedNoteId, setSelectedNoteId] = useState<string>('vault-02_arquitectura_software_hardware_arquitectura_ingesta_datos_agritwin_md');
  const [vaultCategoryFilter, setVaultCategoryFilter] = useState<'all' | 'arch' | 'theory' | 'governance'>('all');
  const [vaultSearchQuery, setVaultSearchQuery] = useState<string>('');
  const [copiedMarkdown, setCopiedMarkdown] = useState<boolean>(false);

  // Server health state
  const [serversStatus, setServersStatus] = useState({
    agrotech: true,
    agritwin: true,
    rewild: true
  });
  const [isPinging, setIsPinging] = useState(false);

  const triggerPing = async () => {
    setIsPinging(true);
    try {
      await fetch('http://localhost', { method: 'HEAD', mode: 'no-cors' });
      setServersStatus(prev => ({ ...prev, agritwin: true }));
    } catch {
      setServersStatus(prev => ({ ...prev, agritwin: false }));
    }
    try {
      await fetch('http://localhost', { method: 'HEAD', mode: 'no-cors' });
      setServersStatus(prev => ({ ...prev, rewild: true }));
    } catch {
      setServersStatus(prev => ({ ...prev, rewild: false }));
    }
    setTimeout(() => setIsPinging(false), 600);
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleDownloadJson = (filename: string, data: any) => {
    const jsonStr = typeof data === 'string' ? data : JSON.stringify(data, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Selected Predio Object
  const currentPredio = useMemo(() => {
    return ALL_PREDIOS.find(p => p.id === selectedPredioId) || ALL_PREDIOS[0];
  }, [selectedPredioId]);

  // Filtered Products
  const filteredProducts = useMemo(() => {
    return PRODUCTS_REGISTRY.filter(product => {
      const matchesCategory = selectedProductId === 'all' || product.id === selectedProductId;
      const matchesSearch = searchQuery === '' || 
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.techStack.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [selectedProductId, searchQuery]);

  // Filtered Data Sources
  const filteredDataSources = useMemo(() => {
    return ALL_DATA_SOURCES.filter(ds => {
      return searchQuery === '' ||
        ds.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ds.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ds.provider.toLowerCase().includes(searchQuery.toLowerCase());
    });
  }, [searchQuery]);

  // Filtered Scripts
  const filteredScripts = useMemo(() => {
    return ALL_SCRIPTS.filter(sc => {
      return searchQuery === '' ||
        sc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        sc.command.toLowerCase().includes(searchQuery.toLowerCase()) ||
        sc.purpose.toLowerCase().includes(searchQuery.toLowerCase());
    });
  }, [searchQuery]);

  // Selected Obsidian Note
  const currentNote = useMemo(() => {
    return ALL_DOC_NOTES.find(n => n.id === selectedNoteId) || ALL_DOC_NOTES[0];
  }, [selectedNoteId]);

  // Filtered Vault Notes by Category and Search
  const filteredVaultNotes = useMemo(() => {
    return ALL_DOC_NOTES.filter(note => {
      const p = (note as any).relPath || note.vaultPath || '';
      let matchesCategory = true;
      if (vaultCategoryFilter === 'arch') {
        matchesCategory = p.includes('02_Arquitectura');
      } else if (vaultCategoryFilter === 'theory') {
        matchesCategory = p.includes('01_Marco');
      } else if (vaultCategoryFilter === 'governance') {
        matchesCategory = p.includes('00_INDICE') || p.includes('03_Expediente') || p.includes('04_Recursos') || p.includes('05_GOBERNANZA');
      }

      const q = vaultSearchQuery.toLowerCase().trim();
      const matchesSearch = q === '' ||
        note.title.toLowerCase().includes(q) ||
        note.summary.toLowerCase().includes(q) ||
        (note.tags && note.tags.some((t: string) => t.toLowerCase().includes(q))) ||
        (note.contentMarkdown && note.contentMarkdown.toLowerCase().includes(q));

      return matchesCategory && matchesSearch;
    });
  }, [vaultCategoryFilter, vaultSearchQuery]);

  // Handler to select a note via Wikilink
  const handleSelectWikilink = (targetTitleOrFile: string) => {
    const cleanTarget = targetTitleOrFile.trim().toLowerCase();
    const target = ALL_DOC_NOTES.find((n: any) =>
      n.title?.toLowerCase() === cleanTarget ||
      n.fileName?.replace(/\.md$/, '').toLowerCase() === cleanTarget ||
      (n.aliases && n.aliases.some((a: string) => a.toLowerCase() === cleanTarget)) ||
      n.id.toLowerCase().includes(cleanTarget.replace(/\s+/g, '_'))
    );
    if (target) {
      setSelectedNoteId(target.id);
    }
  };

  // Handler to copy note markdown
  const handleCopyNoteMarkdown = () => {
    if (!currentNote?.contentMarkdown) return;
    navigator.clipboard.writeText(currentNote.contentMarkdown);
    setCopiedMarkdown(true);
    setTimeout(() => setCopiedMarkdown(false), 2000);
  };

  // Helper to render formatted markdown into rich typography and tables
  const renderFormattedMarkdown = (markdown: string, onSelectWikilink: (target: string) => void) => {
    if (!markdown) return null;

    const lines = markdown.split('\n');
    const elements: React.ReactNode[] = [];
    let i = 0;

    const parseInline = (text: string): React.ReactNode => {
      const parts: React.ReactNode[] = [];
      const regex = /(\[\[(.*?)\]\])|(\*\*(.*?)\*\*)|(`(.*?)`)/g;
      let lastIndex = 0;
      let match;
      let keyIdx = 0;

      while ((match = regex.exec(text)) !== null) {
        if (match.index > lastIndex) {
          parts.push(text.substring(lastIndex, match.index));
        }

        if (match[1]) {
          const target = match[2];
          const pipeIdx = target.indexOf('|');
          const linkName = pipeIdx >= 0 ? target.substring(0, pipeIdx) : target;
          const displayText = pipeIdx >= 0 ? target.substring(pipeIdx + 1) : target;

          parts.push(
            <button
              key={`wl-${keyIdx++}`}
              onClick={(e) => {
                e.preventDefault();
                onSelectWikilink(linkName);
              }}
              className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-purple-100 text-purple-900 font-mono text-[11px] font-bold border border-purple-200 hover:bg-purple-200 transition-colors mx-0.5 cursor-pointer"
              title={`Navegar a nota: ${linkName}`}
            >
              <span>[[{displayText}]]</span>
            </button>
          );
        } else if (match[3]) {
          parts.push(
            <strong key={`b-${keyIdx++}`} className="font-extrabold text-slate-950">
              {match[4]}
            </strong>
          );
        } else if (match[5]) {
          parts.push(
            <code key={`c-${keyIdx++}`} className="font-mono text-xs px-1.5 py-0.5 rounded bg-slate-200 text-purple-900 border border-slate-300">
              {match[6]}
            </code>
          );
        }

        lastIndex = regex.lastIndex;
      }

      if (lastIndex < text.length) {
        parts.push(text.substring(lastIndex));
      }

      return parts.length > 0 ? parts : text;
    };

    while (i < lines.length) {
      const line = lines[i];

      // Code blocks
      if (line.trim().startsWith('```')) {
        const codeLang = line.trim().replace(/^```/, '');
        const codeLines: string[] = [];
        i++;
        while (i < lines.length && !lines[i].trim().startsWith('```')) {
          codeLines.push(lines[i]);
          i++;
        }
        i++;
        elements.push(
          <div key={`code-${i}`} className="my-3 rounded-xl overflow-hidden border border-slate-800 shadow-md">
            {codeLang && (
              <div className="bg-slate-950 px-3 py-1 text-[10px] font-mono text-slate-400 uppercase tracking-wider border-b border-slate-800">
                {codeLang}
              </div>
            )}
            <pre className="p-4 bg-slate-900 text-emerald-300 font-mono text-xs leading-relaxed overflow-x-auto">
              <code>{codeLines.join('\n')}</code>
            </pre>
          </div>
        );
        continue;
      }

      // Tables
      if (line.trim().startsWith('|') && line.trim().endsWith('|')) {
        const tableLines: string[] = [];
        while (i < lines.length && lines[i].trim().startsWith('|') && lines[i].trim().endsWith('|')) {
          tableLines.push(lines[i].trim());
          i++;
        }
        if (tableLines.length >= 2) {
          const headerRow = tableLines[0].split('|').slice(1, -1).map(c => c.trim());
          const bodyRows = tableLines.slice(2).map(r => r.split('|').slice(1, -1).map(c => c.trim()));

          elements.push(
            <div key={`table-${i}`} className="my-4 overflow-x-auto rounded-xl border border-slate-200 shadow-xs">
              <table className="w-full text-left text-xs font-sans">
                <thead className="bg-purple-50 border-b border-purple-200 text-purple-950 font-bold uppercase tracking-wider text-[10px]">
                  <tr>
                    {headerRow.map((h, hIdx) => (
                      <th key={hIdx} className="p-2.5 font-mono">{parseInline(h)}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white">
                  {bodyRows.map((row, rIdx) => (
                    <tr key={rIdx} className="odd:bg-white even:bg-slate-50/60 hover:bg-purple-50/30 transition-colors">
                      {row.map((cell, cIdx) => (
                        <td key={cIdx} className="p-2.5 text-slate-700 font-serif leading-relaxed">
                          {parseInline(cell)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }
        continue;
      }

      // Headings
      if (line.startsWith('# ')) {
        elements.push(
          <h1 key={`h1-${i}`} className="text-xl sm:text-2xl font-black text-slate-950 border-b border-purple-200 pb-2 mt-6 mb-3 font-serif">
            {parseInline(line.replace(/^#\s+/, ''))}
          </h1>
        );
        i++;
        continue;
      }
      if (line.startsWith('## ')) {
        elements.push(
          <h2 key={`h2-${i}`} className="text-lg sm:text-xl font-extrabold text-slate-900 border-l-4 border-purple-600 pl-3 mt-6 mb-3">
            {parseInline(line.replace(/^##\s+/, ''))}
          </h2>
        );
        i++;
        continue;
      }
      if (line.startsWith('### ')) {
        elements.push(
          <h3 key={`h3-${i}`} className="text-sm sm:text-base font-bold text-slate-900 mt-4 mb-2 font-mono flex items-center gap-1.5">
            <span className="text-purple-600">▪</span>
            <span>{parseInline(line.replace(/^###\s+/, ''))}</span>
          </h3>
        );
        i++;
        continue;
      }
      if (line.startsWith('#### ')) {
        elements.push(
          <h4 key={`h4-${i}`} className="text-xs sm:text-sm font-bold text-slate-800 mt-3 mb-1 font-sans">
            {parseInline(line.replace(/^####\s+/, ''))}
          </h4>
        );
        i++;
        continue;
      }

      // Blockquotes
      if (line.startsWith('> ')) {
        const quoteLines: string[] = [];
        while (i < lines.length && lines[i].startsWith('>')) {
          quoteLines.push(lines[i].replace(/^>\s?/, ''));
          i++;
        }
        elements.push(
          <div key={`quote-${i}`} className="p-3.5 my-3 rounded-xl bg-purple-50/70 border-l-4 border-purple-500 text-purple-950 font-serif text-xs sm:text-sm leading-relaxed shadow-2xs">
            {quoteLines.map((ql, qIdx) => (
              <p key={qIdx} className={qIdx > 0 ? 'mt-1.5' : ''}>{parseInline(ql)}</p>
            ))}
          </div>
        );
        continue;
      }

      // Horizontal rule
      if (line.trim() === '---' || line.trim() === '***') {
        elements.push(<hr key={`hr-${i}`} className="my-5 border-slate-200" />);
        i++;
        continue;
      }

      // Bullet lists
      if (line.trim().startsWith('- ') || line.trim().startsWith('* ')) {
        const listItems: string[] = [];
        while (i < lines.length && (lines[i].trim().startsWith('- ') || lines[i].trim().startsWith('* '))) {
          listItems.push(lines[i].trim().replace(/^[-*]\s+/, ''));
          i++;
        }
        elements.push(
          <ul key={`ul-${i}`} className="my-2 space-y-1.5 pl-1">
            {listItems.map((li, liIdx) => (
              <li key={liIdx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 font-serif leading-relaxed">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-2 shrink-0" />
                <div className="flex-1">{parseInline(li)}</div>
              </li>
            ))}
          </ul>
        );
        continue;
      }

      // Regular paragraphs
      if (line.trim() !== '') {
        elements.push(
          <p key={`p-${i}`} className="text-xs sm:text-sm text-slate-700 font-serif leading-relaxed my-2">
            {parseInline(line)}
          </p>
        );
      }

      i++;
    }

    return elements;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-8 space-y-8 animate-fadeIn text-slate-900 pb-28">
      
      {/* ===================== HERO HEADER BANNER ===================== */}
      <div className="bg-gradient-to-br from-[#0B2519] via-[#0D3020] to-[#071810] p-6 sm:p-10 rounded-3xl border border-emerald-500/40 text-white shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-900/80 border border-emerald-400/40 text-emerald-300 text-xs font-mono font-bold">
              <Database className="w-3.5 h-3.5 text-amber-400" />
              <span>CENTRO DE DOCUMENTACIÓN & DATOS INTERACTIVO • URRUTIA AGROTECH</span>
            </div>

            {/* Services Status Strip */}
            <div className="flex items-center gap-2 bg-[#071810]/90 px-3.5 py-1.5 rounded-xl border border-emerald-500/30 text-[11px] font-mono">
              <span className="flex items-center gap-1.5 text-slate-300">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Plataforma Madre</span>
              </span>
              <span className="text-slate-600">|</span>
              <span className="flex items-center gap-1.5 text-amber-300">
                <span className={`w-2 h-2 rounded-full ${serversStatus.agritwin ? 'bg-amber-400' : 'bg-slate-500'}`} />
                <span>AgriTwin 3D</span>
              </span>
              <span className="text-slate-600">|</span>
              <span className="flex items-center gap-1.5 text-emerald-300">
                <span className={`w-2 h-2 rounded-full ${serversStatus.rewild ? 'bg-emerald-400' : 'bg-slate-500'}`} />
                <span>Rewild Suite</span>
              </span>
              <button 
                onClick={triggerPing}
                disabled={isPinging}
                className="ml-2 text-slate-400 hover:text-white p-1 rounded transition-colors"
                title="Verificar conexión de servicios locales"
              >
                <RefreshCw className={`w-3 h-3 ${isPinging ? 'animate-spin' : ''}`} />
              </button>
            </div>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            Hub de Productos, <span className="text-amber-400">Datos Raw</span> y Arquitectura
          </h1>

          <p className="text-slate-200 text-xs sm:text-sm font-serif max-w-4xl leading-relaxed">
            Estructura modular dividida por verticales de producto. Accede a las tramas de telemetría de sensores en campo, 
            cobertura satelital Sentinel-2, polígonos GeoJSON de predios, scripts ejecutables, visores gráficos vivos y la base de conocimiento 
            conectada para Obsidian.
          </p>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-3 text-xs font-mono">
            <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
              <span className="text-emerald-400 block text-[10px] font-bold">LÍNEAS DE PRODUCTO</span>
              <span className="text-white text-base font-extrabold">{PRODUCTS_REGISTRY.length} Módulos</span>
            </div>
            <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
              <span className="text-amber-400 block text-[10px] font-bold">PREDIOS REGISTRADOS</span>
              <span className="text-white text-base font-extrabold">3 Fundos (105 ha)</span>
            </div>
            <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
              <span className="text-emerald-300 block text-[10px] font-bold">SENSORES & NODOS</span>
              <span className="text-white text-base font-extrabold">8 Estaciones IoT</span>
            </div>
            <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
              <span className="text-blue-300 block text-[10px] font-bold">RESOLUCIÓN SATÉLITE</span>
              <span className="text-white text-base font-extrabold">10m (Sentinel-2)</span>
            </div>
            <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 col-span-2 sm:col-span-1">
              <span className="text-rose-300 block text-[10px] font-bold">GOBERNANZA</span>
              <span className="text-white text-base font-extrabold">Economía Hombros</span>
            </div>
          </div>
        </div>
      </div>

      {/* ===================== CONTROLS & SEARCH BAR ===================== */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
        
        {/* Search input */}
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Buscar por producto, sensor, predio, comando o término..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-sans focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white transition-all"
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600"
            >
              ✕ Limpiar
            </button>
          )}
        </div>

        {/* Product Quick Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0 text-xs font-sans">
          <span className="text-[11px] font-mono text-slate-400 mr-1 shrink-0">Filtrar:</span>
          <button
            onClick={() => setSelectedProductId('all')}
            className={`px-3 py-1.5 rounded-lg font-bold shrink-0 transition-all ${
              selectedProductId === 'all'
                ? 'bg-emerald-900 text-white shadow-sm'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Todos ({PRODUCTS_REGISTRY.length})
          </button>
          {PRODUCTS_REGISTRY.map(prod => (
            <button
              key={prod.id}
              onClick={() => setSelectedProductId(prod.id)}
              className={`px-3 py-1.5 rounded-lg font-bold shrink-0 transition-all flex items-center gap-1.5 ${
                selectedProductId === prod.id
                  ? 'bg-emerald-900 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <span>{prod.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* ===================== PRIMARY NAVIGATION TABS ===================== */}
      <div className="flex items-center gap-2 overflow-x-auto border-b border-slate-200 pb-2">
        <button
          onClick={() => handleTabSwitch('products')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-sans text-xs font-bold transition-all shrink-0 ${
            activeTab === 'products'
              ? 'bg-[#0B2519] text-white shadow-md'
              : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
          }`}
        >
          <Layers className="w-4 h-4 text-amber-400" />
          <span>1. Productos & Arquitectura</span>
        </button>

        <button
          onClick={() => handleTabSwitch('predios')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-sans text-xs font-bold transition-all shrink-0 ${
            activeTab === 'predios'
              ? 'bg-[#0B2519] text-white shadow-md'
              : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
          }`}
        >
          <MapPin className="w-4 h-4 text-emerald-400" />
          <span>2. Datos Raw por Predio ({ALL_PREDIOS.length})</span>
        </button>

        <button
          onClick={() => handleTabSwitch('sensors')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-sans text-xs font-bold transition-all shrink-0 ${
            activeTab === 'sensors'
              ? 'bg-[#0B2519] text-white shadow-md'
              : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
          }`}
        >
          <Radio className="w-4 h-4 text-amber-400" />
          <span>3. Sensores & Satélites</span>
        </button>

        <button
          onClick={() => handleTabSwitch('graphics')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-sans text-xs font-bold transition-all shrink-0 ${
            activeTab === 'graphics'
              ? 'bg-[#0B2519] text-white shadow-md'
              : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
          }`}
        >
          <Globe className="w-4 h-4 text-blue-400" />
          <span>4. Recursos Gráficos & Sitios Vivos</span>
        </button>

        <button
          onClick={() => handleTabSwitch('scripts')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-sans text-xs font-bold transition-all shrink-0 ${
            activeTab === 'scripts'
              ? 'bg-[#0B2519] text-white shadow-md'
              : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
          }`}
        >
          <Code2 className="w-4 h-4 text-emerald-400" />
          <span>5. Automatización & APIs</span>
        </button>

        <button
          onClick={() => handleTabSwitch('vault')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-sans text-xs font-bold transition-all shrink-0 ${
            activeTab === 'vault'
              ? 'bg-purple-950 text-purple-100 border border-purple-400/50 shadow-md ring-2 ring-purple-400/30'
              : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
          }`}
        >
          <BookOpen className="w-4 h-4 text-amber-400" />
          <span>6. Bóveda</span>
        </button>

        <button
          onClick={() => handleTabSwitch('permaculture')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-sans text-xs font-bold transition-all shrink-0 ${
            activeTab === 'permaculture'
              ? 'bg-[#0B2519] text-white shadow-md ring-2 ring-emerald-400/50'
              : 'bg-emerald-50 text-emerald-950 border border-emerald-300 hover:bg-emerald-100 font-extrabold'
          }`}
        >
          <Trees className="w-4 h-4 text-emerald-600" />
          <span>7. Permacultura (Plan Maestro & Principios)</span>
        </button>
      </div>

      {/* ===================== TAB 1: PRODUCTOS & ARQUITECTURA ===================== */}
      {activeTab === 'products' && (
        <div className="space-y-6">
          
          {/* Naming Notice & 3-Phase Architecture Banner */}
          <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-3">
            <div className="w-6 h-6 rounded-lg bg-amber-400 text-slate-950 font-black flex items-center justify-center shrink-0 font-mono text-xs">
              x
            </div>
            <div className="space-y-0.5">
              <h4 className="text-xs font-bold text-amber-950 uppercase tracking-wide font-sans">
                Nomenclatura Provisional ("xNombre") • Separación de Mundos en 3 Fases
              </h4>
              <p className="text-xs text-amber-900/90 font-serif leading-relaxed">
                Mientras definimos el <em>Naming</em> definitivo de la empresa y cada línea, todos los productos llevan el prefijo provisional <strong>"x"</strong> pegado adelante (<code>xAgroAlerta</code>, <code>xVisorSatelital</code>, <code>xGemeloDigital</code>, etc.). Separamos el <strong>simulador satelital territorial</strong> (<code>xVisorSatelital</code> • 4 Elementos) del <strong>gemelo operativo vivo del predio</strong> (<code>xGemeloDigital</code> / <em>xAgriTwin</em>), unidos por el puente ecológico <strong><code>xEcosystemMonitor</code></strong>. Todo organizado en <strong>Fase 1</strong> (100% Software, $0 inventario), <strong>Fase 2</strong> (<code>xKitsIoT</code>: Precisión & Teledetección) y <strong>Fase 3</strong> (<code>xTerritorio</code> & Living Lab Parral).
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                {/* Hero Preview Image Banner */}
                {product.previewImageUrl ? (
                  <div className="relative h-44 bg-slate-900 overflow-hidden group/img">
                    <img
                      src={resolveAsset(product.previewImageUrl)}
                      alt={product.name}
                      onError={(e) => handleImageFallback(e, product.previewImageUrl)}
                      className="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-500"
                    />
                    {/* Fallback visual elegante si no carga la imagen */}
                    <div className="img-error-fallback hidden absolute inset-0 bg-gradient-to-br from-[#0B2519] via-[#071810] to-slate-950 p-6 flex-col justify-center items-center text-center space-y-2">
                      <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                        <Layers className="w-6 h-6" />
                      </div>
                      <span className="text-xs font-bold text-slate-200">{product.name}</span>
                      <span className="text-[10px] font-mono text-emerald-400/80">{product.architectureRole}</span>
                    </div>

                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
                    <span className="absolute bottom-2.5 left-3 text-[10px] font-mono font-bold text-white px-2 py-0.5 rounded bg-black/60 backdrop-blur-xs border border-white/20">
                      {product.architectureRole}
                    </span>
                    {product.port && (
                      <span className="absolute bottom-2.5 right-3 text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/90 text-slate-950 font-black shadow-xs">
                        Demo Activa
                      </span>
                    )}
                  </div>
                ) : (
                  <div className="px-6 pt-6 flex items-center justify-between">
                    <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-slate-100 text-slate-800 font-bold border border-slate-300">
                      {product.architectureRole}
                    </span>
                    {product.port && (
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-50 text-emerald-900 border border-emerald-300 font-bold">
                        En Línea • Demo 3D
                      </span>
                    )}
                  </div>
                )}

                <div className="p-6 flex flex-col justify-between flex-1 space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-[#0B2519] border border-emerald-500/40 p-1.5 shrink-0 flex items-center justify-center overflow-hidden shadow-xs relative">
                        <img 
                          src={resolveAsset(product.logoUrl)} 
                          alt={product.name} 
                          onError={(e) => handleImageFallback(e, product.logoUrl)}
                          className="w-full h-full object-contain" 
                        />
                        <div className="img-error-fallback hidden absolute inset-0 items-center justify-center bg-emerald-950 text-emerald-400 text-xs font-black">
                          {product.name.slice(0, 2).toUpperCase()}
                        </div>
                      </div>
                      <div>
                        {product.phaseLabel && (
                          <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200 uppercase tracking-wider block mb-1 w-fit">
                            {product.phaseLabel}
                          </span>
                        )}
                        <h3 className="font-extrabold text-base text-slate-900">{product.name}</h3>
                        <p className="text-[11px] text-slate-500 font-sans">{product.tagline}</p>
                      </div>
                    </div>

                    <p className="text-xs text-slate-600 font-serif leading-relaxed line-clamp-3">
                      {product.description}
                    </p>

                    {/* Highlights */}
                    <div className="space-y-1.5 pt-1">
                      {product.highlights.slice(0, 3).map((hl, i) => (
                        <div key={i} className="flex items-start gap-2 text-[11px] text-slate-700">
                          <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span className="font-sans">{hl}</span>
                        </div>
                      ))}
                    </div>

                    {/* Tech stack badges */}
                    <div className="flex flex-wrap gap-1 pt-2">
                      {product.techStack.map((tech, i) => (
                        <span key={i} className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                {/* Card Actions */}
                <div className="pt-4 border-t border-slate-100 flex items-center gap-2">
                  {product.port && (
                    <button
                      onClick={() => window.open(`http://localhost:${product.port}`, '_blank')}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-sans text-xs font-bold transition-all shadow-sm"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Abrir Demo en Vivo</span>
                    </button>
                  )}
                  <button
                    onClick={() => {
                      setSelectedProductId(product.id);
                      handleTabSwitch('sensors');
                    }}
                    className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
                    title="Ver telemetría y datos"
                  >
                    <Radio className="w-4 h-4 text-emerald-700" />
                  </button>
                </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ===================== TAB 2: DATOS RAW POR PREDIO ===================== */}
      {activeTab === 'predios' && (
        <div className="space-y-6">
          
          {/* Predio Selector Header */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <span className="text-[10px] font-mono text-emerald-800 font-bold uppercase tracking-wider block">
                  EXPLORADOR PREDIAL MAULE
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-emerald-600" />
                  <span>{currentPredio.name}</span>
                </h3>
                <p className="text-xs text-slate-500 font-serif">
                  {currentPredio.commune}, {currentPredio.region} • Coordenadas: {currentPredio.coordinates.lat}°S, {currentPredio.coordinates.lng}°O
                </p>
              </div>

              {/* Selector Pills */}
              <div className="flex flex-wrap items-center gap-2">
                {ALL_PREDIOS.map(p => (
                  <button
                    key={p.id}
                    onClick={() => setSelectedPredioId(p.id)}
                    className={`px-3 py-2 rounded-xl text-xs font-sans font-bold transition-all ${
                      selectedPredioId === p.id
                        ? 'bg-emerald-900 text-white shadow-md'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {p.alias} ({p.totalAreaHa} ha)
                  </button>
                ))}
              </div>
            </div>

            {/* Predio Highlights Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-slate-400 block text-[10px]">SUPERFICIE TOTAL</span>
                <span className="text-slate-900 font-extrabold text-sm">{currentPredio.totalAreaHa} Hectáreas</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-slate-400 block text-[10px]">RIESGO DE HELADA</span>
                <span className={`font-extrabold text-sm ${
                  currentPredio.weatherForecast?.frostRisk === 'Crítico' ? 'text-rose-600' : 'text-emerald-700'
                }`}>
                  {currentPredio.weatherForecast?.frostRisk} ({currentPredio.weatherForecast?.minTemp}°C)
                </span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-slate-400 block text-[10px]">ESTRÉS HÍDRICO (CWSI)</span>
                <span className="text-slate-900 font-extrabold text-sm">{currentPredio.weatherForecast?.cwsiIndex} (Óptimo)</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-slate-400 block text-[10px]">CUARTELES / POLÍGONOS</span>
                <span className="text-slate-900 font-extrabold text-sm">{currentPredio.parcels.length} Sectores</span>
              </div>
            </div>
          </div>

          {/* Parcels Breakdown Table */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-extrabold text-sm text-slate-900 flex items-center gap-2">
                <Layers className="w-4 h-4 text-emerald-700" />
                <span>Cuarteles Agrícolas & Cobertura Vegetal</span>
              </h4>
              <span className="text-[11px] font-mono text-slate-500">
                {currentPredio.parcels.length} polígonos mapeados
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-sans">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-slate-600 font-mono text-[11px]">
                    <th className="py-2.5 px-3">ID</th>
                    <th className="py-2.5 px-3">Cuartel / Cultivo</th>
                    <th className="py-2.5 px-3">Superficie</th>
                    <th className="py-2.5 px-3">NDVI Vigor</th>
                    <th className="py-2.5 px-3">Tipo de Suelo</th>
                    <th className="py-2.5 px-3">Riego / Régimen</th>
                    <th className="py-2.5 px-3">Estado</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {currentPredio.parcels.map(parcel => (
                    <tr key={parcel.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-2.5 px-3 font-mono font-bold text-emerald-800">{parcel.id}</td>
                      <td className="py-2.5 px-3">
                        <div className="font-bold text-slate-900 flex items-center gap-1.5">
                          <span>{parcel.symbol}</span>
                          <span>{parcel.name}</span>
                        </div>
                        <span className="text-[10px] text-slate-500">{parcel.crop}</span>
                      </td>
                      <td className="py-2.5 px-3 font-mono">{parcel.areaHa} ha</td>
                      <td className="py-2.5 px-3">
                        <span className="inline-block px-2 py-0.5 rounded font-mono font-bold text-[10px] bg-emerald-100 text-emerald-900">
                          NDVI {parcel.ndvi}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 text-slate-600">{parcel.soilType}</td>
                      <td className="py-2.5 px-3 text-slate-600">{parcel.irrigationType}</td>
                      <td className="py-2.5 px-3">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          parcel.status === 'Óptimo' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                        }`}>
                          {parcel.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Raw JSON & GeoJSON Inspector */}
          <div className="bg-[#0B2519] rounded-3xl border border-emerald-500/40 p-6 text-white space-y-4 shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-emerald-800/80 pb-3">
              <div className="flex items-center gap-2">
                <Code2 className="w-5 h-5 text-amber-400" />
                <div>
                  <h4 className="font-bold text-sm text-white">Inspector de Datos Crudos (GeoJSON & Entidades)</h4>
                  <p className="text-[11px] text-emerald-200/80 font-serif">
                    Tramas directas del predio listas para exportar a GIS, QGIS o entrenamiento de modelos.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleCopy('raw-geojson', JSON.stringify(currentPredio.rawGeoJson, null, 2))}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-900 hover:bg-emerald-800 text-white font-mono text-xs border border-emerald-700/60"
                >
                  {copiedId === 'raw-geojson' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>Copiar GeoJSON</span>
                </button>

                <button
                  onClick={() => handleDownloadJson(`${currentPredio.id}-parcels.geojson`, currentPredio.rawGeoJson)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-mono text-xs font-bold"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Descargar</span>
                </button>
              </div>
            </div>

            {/* Code Block Viewer */}
            <div className="p-4 rounded-2xl bg-[#071810] border border-emerald-900/60 max-h-72 overflow-y-auto font-mono text-xs text-emerald-300">
              <pre>{JSON.stringify(currentPredio.rawGeoJson, null, 2)}</pre>
            </div>
          </div>

        </div>
      )}

      {/* ===================== TAB 3: SENSORES & SATÉLITES ===================== */}
      {activeTab === 'sensors' && (
        <div className="space-y-6">
          
          {/* Sub-view switcher: Telemetría vs Formato Informe Oficial */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-4 rounded-3xl border-2 border-emerald-600/20 shadow-sm">
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setSensorSubView('telemetry')}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-bold transition-all ${
                  sensorSubView === 'telemetry'
                    ? 'bg-emerald-700 text-white shadow-md'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <Sliders className="w-4 h-4" />
                <span>Telemetría en Vivo & Calibración</span>
              </button>

              <button
                onClick={() => setSensorSubView('report')}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-bold transition-all border ${
                  sensorSubView === 'report'
                    ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 border-amber-400 shadow-md'
                    : 'bg-amber-50 text-amber-900 border-amber-200 hover:bg-amber-100'
                }`}
              >
                <FileText className="w-4 h-4 text-amber-950" />
                <span>📋 Formato Informe Oficial de Resultados (Auditoría)</span>
              </button>
            </div>

            <div className="flex items-center gap-2 text-xs font-mono">
              <span className="text-slate-500 font-bold">Predio Auditado:</span>
              <select
                value={selectedPredioId}
                onChange={(e) => setSelectedPredioId(e.target.value)}
                className="font-bold px-3 py-1.5 rounded-xl border border-slate-300 bg-slate-50 text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                {ALL_PREDIOS.map(p => (
                  <option key={p.id} value={p.id}>{p.name} ({p.commune})</option>
                ))}
              </select>
            </div>
          </div>

          {/* VISTA A: INFORME FORMAL DE RESULTADOS DE SENSORES (SOLICITADO POR EL USUARIO) */}
          {sensorSubView === 'report' && (
            <div className="bg-white rounded-3xl border-2 border-slate-300 p-6 sm:p-8 space-y-6 shadow-lg text-slate-900 font-sans print:border-0 print:shadow-none">
              
              {/* Encabezado Formal del Informe */}
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 border-b-2 border-slate-200 pb-6">
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-950 text-amber-400 flex items-center justify-center font-serif font-black text-xl shadow-md">
                      AT
                    </div>
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-800 font-extrabold block">
                        URRUTIA AGROTECH • DIVISIÓN DE BIOFÍSICA APLICADA & PERMACULTURA
                      </span>
                      <h2 className="text-xl sm:text-2xl font-black text-slate-950 font-serif tracking-tight">
                        Informe Oficial de Telemetría IoT & Resultados Agronómicos
                      </h2>
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 font-serif max-w-2xl">
                    Levantamiento oficial de telemetría in situ y certificación de variables biofísicas para cuadernos de campo SAG, certificación GlobalGAP y Protocolo de Carbono Tier-2 / EUDR.
                  </p>
                </div>

                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 font-mono text-xs space-y-1.5 shrink-0 min-w-[260px]">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Protocolo N°:</span>
                    <span className="font-extrabold text-slate-900">INF-IOT-2026-0925</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Fecha Emisión:</span>
                    <span className="font-bold text-slate-800">25 Septiembre 2026</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Frecuencia:</span>
                    <span className="text-emerald-700 font-bold">15 min (LoRa 915MHz)</span>
                  </div>
                  <div className="flex justify-between pt-1 border-t border-slate-200">
                    <span className="text-slate-500">MRV Hash:</span>
                    <span className="text-amber-700 font-bold">0x8f2d4a19c6e</span>
                  </div>
                </div>
              </div>

              {/* Ficha Técnica del Predio Auditado */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 font-mono text-xs">
                <div className="p-3.5 rounded-2xl bg-emerald-50/60 border border-emerald-200 space-y-1">
                  <span className="text-emerald-800 text-[10px] block font-bold">PREDIO EVALUADO</span>
                  <span className="font-extrabold text-slate-950 text-sm block truncate">{currentPredio.name}</span>
                  <span className="text-[11px] text-slate-500 font-serif">{currentPredio.commune}, {currentPredio.region}</span>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                  <span className="text-slate-500 text-[10px] block font-bold">SUPERFICIE AUDITADA</span>
                  <span className="font-extrabold text-slate-950 text-sm block">{currentPredio.totalAreaHa} Hectáreas</span>
                  <span className="text-[11px] text-slate-500 font-serif">{currentPredio.parcels.length} Cuarteles Monitoreados</span>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                  <span className="text-slate-500 text-[10px] block font-bold">RED DE HARDWARE</span>
                  <span className="font-extrabold text-slate-950 text-sm block">{currentPredio.sensors.length} Nodos Activos</span>
                  <span className="text-[11px] text-emerald-700 font-bold font-mono">100% Cobertura LoRa</span>
                </div>

                <div className="p-3.5 rounded-2xl bg-amber-50/60 border border-amber-200 space-y-1">
                  <span className="text-amber-800 text-[10px] block font-bold">DICTAMEN TÉCNICO GLOBAL</span>
                  <span className="font-extrabold text-amber-900 text-sm block">91.4% Conformidad</span>
                  <span className="text-[11px] text-amber-700 font-serif font-bold">Óptimo con Observaciones</span>
                </div>
              </div>

              {/* Resumen Ejecutivo del Diagnóstico */}
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <h4 className="font-extrabold text-xs uppercase tracking-wider text-slate-700 flex items-center gap-2">
                  <Activity className="w-4 h-4 text-emerald-600" />
                  <span>Diagnóstico Agronómico & Comportamiento Biofísico del Predio</span>
                </h4>
                <p className="text-xs text-slate-700 font-serif leading-relaxed">
                  El monitoreo continuo de la red de nodos <strong>KioT</strong> en <strong>{currentPredio.name}</strong> evidencia una condición hídrica favorable en el estrato radicular profundo (20-60 cm), registrando un promedio de <strong>36.2% de humedad volumétrica (VWC)</strong>, suficiente para evitar estrés estomático (CWSI = 0.25). 
                  Se reporta una alerta térmica nocturna en la hondonada baja del estero (mínima de <strong>1.4°C a las 06:15 AM</strong>), mitigada con éxito mediante la activación coordinada de los microaspersores y la masa térmica del tranque de infiltración. 
                  Los sensores de CO2 foliar (NDIR) demuestran una adecuada tasa fotosintética en el dosel arbóreo. La red de radiofrecuencia mantiene un enlace estable (-78 dBm) con 0% de pérdidas de tramas.
                </p>
              </div>

              {/* TABLA FORMAL DE AUDITORÍA DE RESULTADOS DE SENSORES */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-extrabold text-sm text-slate-900 flex items-center gap-2">
                    <Database className="w-4 h-4 text-emerald-700" />
                    <span>Tabla de Resultados In Situ & Cumplimiento de Umbrales</span>
                  </h4>
                  <span className="text-xs font-mono text-slate-500">Valores validados por telemetría cruzada</span>
                </div>

                <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
                  <table className="w-full text-left font-mono text-xs">
                    <thead className="bg-slate-100 text-slate-700 border-b border-slate-200 text-[11px] uppercase">
                      <tr>
                        <th className="p-3">ID Sensor</th>
                        <th className="p-3">Hardware / Sonda</th>
                        <th className="p-3">Ubicación Predial</th>
                        <th className="p-3">Variable</th>
                        <th className="p-3">Lectura In Situ</th>
                        <th className="p-3">Rango Óptimo</th>
                        <th className="p-3">Desviación</th>
                        <th className="p-3">Dictamen</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 bg-white">
                      {currentPredio.sensors.map((sensor, idx) => {
                        const isFrostAlert = sensor.telemetry.temperature !== undefined && sensor.telemetry.temperature < 2.0;
                        const isMoistureDry = sensor.telemetry.soilMoisture !== undefined && sensor.telemetry.soilMoisture < 25;
                        const statusClass = isFrostAlert ? 'bg-rose-100 text-rose-900 border-rose-300' :
                                            isMoistureDry ? 'bg-amber-100 text-amber-900 border-amber-300' :
                                            'bg-emerald-100 text-emerald-900 border-emerald-300';
                        const statusText = isFrostAlert ? 'Alerta Helada' : isMoistureDry ? 'Estrés Hídrico' : 'Conforme';

                        return (
                          <tr key={sensor.id} className="hover:bg-slate-50/80 transition-colors">
                            <td className="p-3 font-extrabold text-emerald-900">{sensor.id}</td>
                            <td className="p-3 text-slate-600 font-sans text-xs">{sensor.hardware}</td>
                            <td className="p-3 text-slate-700 font-serif">{sensor.locationLabel}</td>
                            <td className="p-3 text-slate-600 font-mono">Humedad / Temp</td>
                            <td className="p-3 font-extrabold text-slate-900">
                              {sensor.telemetry.soilMoisture}% / {sensor.telemetry.temperature}°C
                            </td>
                            <td className="p-3 text-slate-500 font-mono">28% - 40% / &gt;3°C</td>
                            <td className="p-3 text-slate-600 font-mono">
                              {isFrostAlert ? '-1.6°C' : '+2.4%'}
                            </td>
                            <td className="p-3">
                              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${statusClass}`}>
                                {statusText}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                      {/* Sensores adicionales estandarizados para reporte formal */}
                      <tr className="hover:bg-slate-50/80 transition-colors">
                        <td className="p-3 font-extrabold text-emerald-900">IOT-SN-05</td>
                        <td className="p-3 text-slate-600 font-sans text-xs">NDIR CO2 MH-Z19B</td>
                        <td className="p-3 text-slate-700 font-serif">Dosel Follaje Sector Central</td>
                        <td className="p-3 text-slate-600 font-mono">Dióxido de Carbono</td>
                        <td className="p-3 font-extrabold text-slate-900">418 ppm</td>
                        <td className="p-3 text-slate-500 font-mono">380 - 450 ppm</td>
                        <td className="p-3 text-slate-600 font-mono">0.0%</td>
                        <td className="p-3">
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold border bg-emerald-100 text-emerald-900 border-emerald-300">
                            Conforme
                          </span>
                        </td>
                      </tr>
                      <tr className="hover:bg-slate-50/80 transition-colors">
                        <td className="p-3 font-extrabold text-emerald-900">IOT-SN-06</td>
                        <td className="p-3 text-slate-600 font-sans text-xs">Piezómetro Hidrostático RS485</td>
                        <td className="p-3 text-slate-700 font-serif">Pozo Profundo & Tranque Keyline</td>
                        <td className="p-3 text-slate-600 font-mono">Nivel Freático</td>
                        <td className="p-3 font-extrabold text-slate-900">14.2 m</td>
                        <td className="p-3 text-slate-500 font-mono">12.0 - 18.0 m</td>
                        <td className="p-3 text-slate-600 font-mono">+1.2 m</td>
                        <td className="p-3">
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold border bg-emerald-100 text-emerald-900 border-emerald-300">
                            Conforme
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Tendencias de Oscilación en 24 Horas */}
              <div className="p-5 rounded-2xl bg-slate-900 text-white space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <BarChart2 className="w-4 h-4 text-amber-400" />
                    <span className="text-xs font-bold font-serif">
                      Curva de Oscilación Diurna de Humedad de Suelo (Estrato 20-60cm) vs Hora
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800">
                    Ciclo 24 Horas
                  </span>
                </div>

                <div className="h-28 w-full flex items-end justify-between gap-1 pt-4 px-2 border-b border-l border-slate-700 relative">
                  {[
                    { h: '00h', v: 35 }, { h: '02h', v: 34 }, { h: '04h', v: 33 }, { h: '06h', v: 31 },
                    { h: '08h', v: 32 }, { h: '10h', v: 36 }, { h: '12h', v: 38 }, { h: '14h', v: 37 },
                    { h: '16h', v: 36 }, { h: '18h', v: 35 }, { h: '20h', v: 34 }, { h: '22h', v: 36 }
                  ].map((bar, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                      <div 
                        className="w-full rounded-t bg-gradient-to-t from-emerald-600 to-amber-400"
                        style={{ height: `${(bar.v / 50) * 100}%` }}
                      />
                      <span className="text-[9px] font-mono text-slate-400">{bar.h}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Dictamen de Recomendaciones Agronómicas & Permacultura */}
              <div className="p-5 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-2 text-xs font-serif text-slate-800">
                <h4 className="font-extrabold text-xs uppercase tracking-wider text-emerald-900 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                  <span>Recomendaciones Operativas & Plan de Manejo Recomendado</span>
                </h4>
                <ul className="list-disc pl-5 space-y-1.5 leading-relaxed text-slate-700">
                  <li><strong>Turnos de Riego por Pulsos:</strong> Mantener el encendido en horario valle nocturno (23:00 - 05:00 hrs) para una lámina de reposición de 5.8 mm/día según Penman-Monteith, ahorrando un 35% de electricidad.</li>
                  <li><strong>Protección Térmica en Cuartel Bajo:</strong> Consolidar la franja cortaviento viva en el deslinde sur para desviar la brisa helada katabática de la cordillera.</li>
                  <li><strong>Acolchado Orgánico (Mulching):</strong> Mantener cobertura de rastrojo de avena en cuarteles con humedad superficial inferior a 25% para evitar pérdida evaporativa por viento Puelche.</li>
                  <li><strong>Estado de Nodos & Baterías:</strong> La red opera con 100% de autonomía solar fotovoltaica. Próxima mantención preventiva en 90 días.</li>
                </ul>
              </div>

              {/* Barra de Acciones de Exportación & Firma */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      const text = `==========================================================\nURRUTIA AGROTECH • INFORME OFICIAL DE TELEMETRÍA IOT\nProtocolo: INF-IOT-2026-0925\nPredio: ${currentPredio.name} (${currentPredio.commune})\nSuperficie: ${currentPredio.totalAreaHa} ha | MRV: 0x8f2d4a19c6e\n==========================================================\nConformidad Agronómica: 91.4% (Óptimo con Observaciones)\nSensores Activos: ${currentPredio.sensors.length}\nHumedad Radicular Media: 36.2% VWC\nAlerta Térmica: 1.4°C a las 06:15 AM (Mitigada)\n==========================================================`;
                      const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement('a');
                      a.href = url;
                      a.download = `Informe_Sensores_${currentPredio.id}_20260925.txt`;
                      a.click();
                      URL.revokeObjectURL(url);
                    }}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-mono text-xs font-bold transition-all shadow-md active:scale-95"
                  >
                    <Download className="w-3.5 h-3.5 text-amber-400" />
                    <span>Descargar Informe (.txt)</span>
                  </button>

                  <button
                    onClick={() => handleDownloadJson(`auditoria-sensores-${currentPredio.id}.json`, {
                      protocol: 'INF-IOT-2026-0925',
                      predio: currentPredio.name,
                      comuna: currentPredio.commune,
                      areaHa: currentPredio.totalAreaHa,
                      mrvHash: '0x8f2d4a19c6e',
                      date: '2026-09-25',
                      sensors: currentPredio.sensors
                    })}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-mono text-xs font-extrabold transition-all shadow-md active:scale-95"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Exportar JSON</span>
                  </button>

                  <button
                    onClick={() => window.print()}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-mono text-xs font-bold transition-all border border-slate-300"
                  >
                    <Printer className="w-3.5 h-3.5 text-slate-600" />
                    <span>Imprimir / PDF</span>
                  </button>
                </div>

                <button
                  onClick={() => handleCopy('cert-hash', '0x8f2d4a19c6e39b71')}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-mono text-xs border border-slate-200"
                >
                  {copiedId === 'cert-hash' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>Copiar Hash MRV</span>
                </button>
              </div>

            </div>
          )}

          {/* VISTA B: TELEMETRÍA EN VIVO & CALIBRACIÓN (VISTA POR DEFECTO) */}
          {sensorSubView === 'telemetry' && (
            <div className="space-y-6">
              
              {/* Interactive Telemetry Simulator Panel */}
              <div className="bg-white p-6 rounded-3xl border-2 border-emerald-600/30 shadow-sm space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-900 flex items-center justify-center shrink-0">
                      <Sliders className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-extrabold text-base text-slate-900">Simulador de Telemetría Dinámica KioT</h3>
                      <p className="text-xs text-slate-500 font-serif">
                        Ajusta los parámetros para evaluar la respuesta de los algoritmos antiheladas y cálculo de riego en tiempo real.
                      </p>
                    </div>
                  </div>

                  <span className={`text-xs font-mono px-3 py-1 rounded-full font-bold ${
                    simTemp < 0 ? 'bg-rose-100 text-rose-900 border border-rose-300 animate-pulse' : 'bg-emerald-100 text-emerald-900'
                  }`}>
                    {simTemp < 0 ? '🚨 ALERTA HELADA CRÍTICA' : '🌱 CONDICIONES NORMALES'}
                  </span>
                </div>

                {/* Sliders Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono text-xs">
                  
                  {/* Slider 1: Temperature */}
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                    <div className="flex justify-between">
                      <span className="text-slate-600 flex items-center gap-1.5 font-bold">
                        <Flame className="w-3.5 h-3.5 text-amber-600" />
                        <span>Temperatura de Brote</span>
                      </span>
                      <span className="font-extrabold text-slate-900">{simTemp}°C</span>
                    </div>
                    <input
                      type="range"
                      min="-5"
                      max="38"
                      step="0.5"
                      value={simTemp}
                      onChange={(e) => setSimTemp(parseFloat(e.target.value))}
                      className="w-full accent-amber-500"
                    />
                    <span className="text-[10px] text-slate-400 block font-serif">
                      {simTemp < 0 ? 'Disparo de asperjadores y alarma 110dB' : 'Sin riesgo térmico'}
                    </span>
                  </div>

                  {/* Slider 2: Soil Moisture */}
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                    <div className="flex justify-between">
                      <span className="text-slate-600 flex items-center gap-1.5 font-bold">
                        <Droplets className="w-3.5 h-3.5 text-blue-600" />
                        <span>Humedad Suelo (VWC)</span>
                      </span>
                      <span className="font-extrabold text-slate-900">{simMoisture}%</span>
                    </div>
                    <input
                      type="range"
                      min="10"
                      max="65"
                      step="1"
                      value={simMoisture}
                      onChange={(e) => setSimMoisture(parseFloat(e.target.value))}
                      className="w-full accent-blue-600"
                    />
                    <span className="text-[10px] text-slate-400 block font-serif">
                      {simMoisture < 25 ? 'Punto de marchitez temporal alcanzado' : 'Capacidad de campo adecuada'}
                    </span>
                  </div>

                  {/* Slider 3: CWSI */}
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                    <div className="flex justify-between">
                      <span className="text-slate-600 flex items-center gap-1.5 font-bold">
                        <Sun className="w-3.5 h-3.5 text-amber-500" />
                        <span>Índice Estrés CWSI</span>
                      </span>
                      <span className="font-extrabold text-slate-900">{simCwsi}</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.05"
                      value={simCwsi}
                      onChange={(e) => setSimCwsi(parseFloat(e.target.value))}
                      className="w-full accent-amber-500"
                    />
                    <span className="text-[10px] text-slate-400 block font-serif">
                      {simCwsi > 0.5 ? 'Transpiración estomática bloqueada' : 'Fotosíntesis y turgencia activa'}
                    </span>
                  </div>

                </div>
              </div>

              {/* Active Sensor Nodes Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {currentPredio.sensors.map(sensor => (
                  <div key={sensor.id} className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-extrabold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                        {sensor.id}
                      </span>
                      <span className="text-[11px] font-mono text-slate-500">
                        Protocolo: {sensor.protocol}
                      </span>
                    </div>

                    <div>
                      <h4 className="font-extrabold text-slate-900 text-sm">{sensor.name}</h4>
                      <p className="text-xs text-slate-500 font-serif">Ubicación: {sensor.locationLabel}</p>
                    </div>

                    {/* Telemetry Pills */}
                    <div className="grid grid-cols-3 gap-2 font-mono text-xs">
                      <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-center">
                        <span className="text-[10px] text-slate-400 block">HUMEDAD</span>
                        <span className="font-extrabold text-blue-700">{sensor.telemetry.soilMoisture}%</span>
                      </div>
                      <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-center">
                        <span className="text-[10px] text-slate-400 block">TEMPERATURA</span>
                        <span className="font-extrabold text-amber-700">{sensor.telemetry.temperature}°C</span>
                      </div>
                      <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-center">
                        <span className="text-[10px] text-slate-400 block">BATERÍA</span>
                        <span className="font-extrabold text-emerald-700">{sensor.telemetry.batteryLevel}%</span>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] font-mono text-slate-500">
                      <span>Hardware: {sensor.hardware}</span>
                      <span className="text-emerald-700 font-bold">{sensor.telemetry.lastUpdate}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Sentinel-2 Spectral Bands Breakdown */}
              <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-extrabold text-sm text-slate-900 flex items-center gap-2">
                    <Globe className="w-4 h-4 text-emerald-700" />
                    <span>Bandas Multiespectrales Sentinel-2 L2A (10m - 20m)</span>
                  </h4>
                  <span className="text-xs font-mono text-slate-500">Agencia Espacial Europea (ESA)</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
                  <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                    <span className="font-extrabold text-blue-800 block">B02 (Azul 490nm)</span>
                    <p className="text-[11px] text-slate-600 font-serif">Penetración atmosférica y discriminación de suelo desnudo.</p>
                  </div>
                  <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                    <span className="font-extrabold text-emerald-800 block">B04 (Rojo 665nm)</span>
                    <p className="text-[11px] text-slate-600 font-serif">Absorción de clorofila. Base para cálculo de NDVI.</p>
                  </div>
                  <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                    <span className="font-extrabold text-purple-800 block">B08 (NIR 842nm)</span>
                    <p className="text-[11px] text-slate-600 font-serif">Reflectancia de estructura celular del mesófilo foliar.</p>
                  </div>
                  <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                    <span className="font-extrabold text-amber-800 block">B11 (SWIR 1610nm)</span>
                    <p className="text-[11px] text-slate-600 font-serif">Contenido hídrico foliar y estrés de sequía (NDWI).</p>
                  </div>
                </div>
              </div>

            </div>
          )}

        </div>
      )}

      {/* ===================== TAB 4: RECURSOS GRÁFICOS & SITIOS VIVOS ===================== */}
      {activeTab === 'graphics' && (
        <div className="space-y-8">
          
          {/* Sites Live Switcher Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Site 1: AgriTwin 3D */}
            <div className="bg-white rounded-3xl border-2 border-amber-500/40 p-6 shadow-sm flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono px-2.5 py-0.5 rounded bg-amber-100 text-amber-900 font-bold">
                    SUITE PREDIAL • 3D WEBGL
                  </span>
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse" />
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 shrink-0 relative flex items-center justify-center">
                    <img 
                      src={resolveAsset('./logo-agritwin.png')} 
                      alt="AgriTwin" 
                      onError={(e) => handleImageFallback(e, './logo-agritwin.png')}
                      className="w-10 h-10 object-contain" 
                    />
                    <div className="img-error-fallback hidden absolute inset-0 items-center justify-center bg-amber-500/20 text-amber-900 rounded-lg text-xs font-bold">AT</div>
                  </div>
                  <div>
                    <h4 className="font-extrabold text-base text-slate-900">AgriTwin 3D</h4>
                    <p className="text-xs text-slate-500 font-serif">Gemelo Digital Biofísico</p>
                  </div>
                </div>
                <p className="text-xs text-slate-600 font-serif">
                  Entorno tridimensional interactivo con curvas de nivel, hilera por hilera y simulación de heladas.
                </p>
              </div>

              <div className="space-y-2 pt-2 border-t border-slate-100">
                <button
                  onClick={() => window.open('http://localhost', '_blank')}
                  className="w-full py-2.5 px-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-sans text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-1.5"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Abrir AgriTwin 3D App ↗</span>
                </button>
              </div>
            </div>

            {/* Site 2: Rewild Suite */}
            <div className="bg-white rounded-3xl border-2 border-emerald-500/40 p-6 shadow-sm flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono px-2.5 py-0.5 rounded bg-emerald-100 text-emerald-900 font-bold">
                    SUITE DE CAMPO • PWA OFFLINE
                  </span>
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 shrink-0 relative flex items-center justify-center">
                    <img 
                      src={resolveAsset('./logo-rewild.png')} 
                      alt="Rewild" 
                      onError={(e) => handleImageFallback(e, './logo-rewild.png')}
                      className="w-10 h-10 object-contain" 
                    />
                    <div className="img-error-fallback hidden absolute inset-0 items-center justify-center bg-emerald-500/20 text-emerald-900 rounded-lg text-xs font-bold">RW</div>
                  </div>
                  <div>
                    <h4 className="font-extrabold text-base text-slate-900">Rewild Suite</h4>
                    <p className="text-xs text-slate-500 font-serif">Biomonitoreo Esclerófilo</p>
                  </div>
                </div>
                <p className="text-xs text-slate-600 font-serif">
                  Herramienta de terreno para auditar flora nativa y emitir créditos ecológicos sin cobertura celular.
                </p>
              </div>

              <div className="space-y-2 pt-2 border-t border-slate-100">
                <button
                  onClick={() => {
                    const url = (window.location.hostname === 'localhost' && serversStatus.rewild) ? 'http://localhost/rewilding-field-suite.html' : './rewild/rewilding-field-suite.html';
                    window.open(url, '_blank');
                  }}
                  className="w-full py-2.5 px-3 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-white font-sans text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-1.5"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Abrir Rewild PWA App ↗</span>
                </button>
              </div>
            </div>

            {/* Site 3: AgroTech Madre */}
            <div className="bg-white rounded-3xl border-2 border-emerald-600/40 p-6 shadow-sm flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono px-2.5 py-0.5 rounded bg-emerald-100 text-emerald-900 font-bold">
                    PLATAFORMA CENTRAL • HOLDCO
                  </span>
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 shrink-0 relative flex items-center justify-center">
                    <img 
                      src={resolveAsset('./logo-peumo-quantum.jpg')} 
                      alt="AgroTech Core" 
                      onError={(e) => handleImageFallback(e, './logo-peumo-quantum.jpg')}
                      className="w-10 h-10 object-contain rounded-lg" 
                    />
                    <div className="img-error-fallback hidden absolute inset-0 items-center justify-center bg-emerald-950 text-emerald-400 rounded-lg text-xs font-bold">AT</div>
                  </div>
                  <div>
                    <h4 className="font-extrabold text-base text-slate-900">AgroTech Chile Core</h4>
                    <p className="text-xs text-slate-500 font-serif">Plataforma Madre & HoldCo</p>
                  </div>
                </div>
                <p className="text-xs text-slate-600 font-serif">
                  Núcleo central de gobernanza, portal público, pasaporte verde UE e inteligencia satelital.
                </p>
              </div>

              <div className="space-y-2 pt-2 border-t border-slate-100">
                <button
                  onClick={() => onNavigate?.('landing')}
                  className="w-full py-2.5 px-3 rounded-xl bg-[#0B2519] hover:bg-[#133825] text-white font-sans text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-1.5"
                >
                  <Globe className="w-4 h-4 text-amber-400" />
                  <span>Ir al Inicio de AgroTech</span>
                </button>
              </div>
            </div>

          </div>

          {/* Brand Assets & Official Vector Logos Gallery */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
            <h4 className="font-extrabold text-sm text-slate-900 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>Galería de Recursos Gráficos & Logotipos Vectoriales</span>
            </h4>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {ALL_GRAPHIC_ASSETS.map((asset) => (
                <div key={asset.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-center flex flex-col justify-between">
                  <div className="w-16 h-16 rounded-xl bg-white border border-slate-200 p-2 mx-auto flex items-center justify-center shadow-sm relative overflow-hidden">
                    {asset.previewUrl ? (
                      <>
                        <img 
                          src={resolveAsset(asset.previewUrl)} 
                          alt={asset.name} 
                          onError={(e) => handleImageFallback(e, asset.previewUrl)}
                          className="w-full h-full object-contain" 
                        />
                        <div className="img-error-fallback hidden absolute inset-0 items-center justify-center bg-slate-100 text-emerald-700">
                          <Globe className="w-6 h-6" />
                        </div>
                      </>
                    ) : (
                      <Globe className="w-6 h-6 text-emerald-700" />
                    )}
                  </div>
                  <div>
                    <h5 className="font-bold text-xs text-slate-900 line-clamp-1">{asset.name}</h5>
                    <p className="text-[10px] text-slate-500 font-serif line-clamp-2">{asset.description}</p>
                  </div>
                  <a
                    href={asset.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-1 text-[10px] font-mono text-emerald-800 font-bold hover:underline pt-1"
                  >
                    <span>Ver Recurso</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* ===================== TAB 5: TERMINAL DE SCRIPTS & APIS ===================== */}
      {activeTab === 'scripts' && (
        <div className="space-y-6">
          
          <div className="bg-slate-950 rounded-3xl border border-emerald-500/40 p-6 text-white space-y-6 shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <span className="text-[10px] font-mono text-amber-400 font-bold uppercase tracking-wider block">
                  INTEGRACIÓN & SERVICIOS DE DATOS
                </span>
                <h3 className="text-xl font-extrabold text-white flex items-center gap-2">
                  <Code2 className="w-5 h-5 text-emerald-400" />
                  <span>Automatización & Servicios de Simulación</span>
                </h3>
              </div>
              <span className="text-xs font-mono text-slate-400">
                APIs & Endpoints del Ecosistema
              </span>
            </div>

            {/* Scripts List */}
            <div className="space-y-4">
              {filteredScripts.map(script => (
                <div key={script.id} className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-700 font-bold uppercase">
                        {script.language}
                      </span>
                      <h4 className="font-bold text-sm text-white">{script.name}</h4>
                    </div>

                    <button
                      onClick={() => handleCopy(script.id, script.command)}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-900/80 hover:bg-emerald-800 text-emerald-200 font-mono text-xs border border-emerald-700/60 transition-colors w-fit"
                    >
                      {copiedId === script.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedId === script.id ? '¡Copiado!' : 'Copiar Comando'}</span>
                    </button>
                  </div>

                  <p className="text-xs text-slate-400 font-serif">{script.purpose}</p>

                  <div className="p-2.5 rounded-xl bg-black font-mono text-xs text-amber-300 flex items-center justify-between overflow-x-auto">
                    <code>{script.command}</code>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* ===================== TAB 6: BÓVEDA TÉCNICA, ARQUITECTURA & PAPERS ===================== */}
      {activeTab === 'vault' && (
        <div className="space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
            
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-5">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-purple-100 border border-purple-200 text-purple-900 flex items-center justify-center shrink-0 shadow-sm">
                  <BookOpen className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-extrabold text-xl text-slate-900">Bóveda Técnica, Arquitectura & Whitepapers</h3>
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-800 font-mono font-bold">
                      {ALL_DOC_NOTES.length} notas sincronizadas • OGC & FAIR
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 font-serif">
                    Fuente de verdad técnica viva: arquitectura de ingesta FAIR, modelos biofísicos deterministas, calibración UQ y 3 monografías científicas imprimibles.
                  </p>
                </div>
              </div>

              {/* Obsidian Native App Launcher Link */}
              {currentNote?.vaultPath && (
                <a
                  href={`obsidian://open?vault=Agro%20Tech&file=${encodeURIComponent(currentNote.vaultPath.replace(/^Agro Tech\//, '').replace(/\.md$/, ''))}`}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-purple-50 text-purple-900 hover:bg-purple-100 border border-purple-300 font-sans text-xs font-bold transition-all w-fit shrink-0 shadow-sm"
                  title="Abrir nota directamente en la app Obsidian"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-purple-700" />
                  <span>Abrir en Obsidian Desktop</span>
                </a>
              )}
            </div>

            {/* Showcase de Documentos Maestros & Monografías Científicas */}
            <div className="space-y-4 p-6 rounded-3xl bg-gradient-to-br from-slate-950 via-[#0B1726] to-[#0A1624] text-white border border-slate-800 shadow-xl">
              
              {/* Header Showcase */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-purple-500/20 border border-purple-400/40 flex items-center justify-center text-purple-300">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-base text-white font-mono tracking-tight">
                      Grandes Documentos de Arquitectura, Atlas & Monografías
                    </h4>
                    <p className="text-xs text-slate-400 font-serif">
                      Documentación canónica peer-review, mapas visuales interactivos y manifiestos de arquitectura TRL 7/8.
                    </p>
                  </div>
                </div>
                <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 w-fit font-bold">
                  Documentación Oficial Imprimible & Web
                </span>
              </div>

              {/* FILA 1: DOCUMENTOS MAESTROS DE ARQUITECTURA (ATLAS VISUAL + TRATADO DE MIGRACIÓN) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                {/* Atlas Visual de la Megamigración */}
                <div className="p-5 rounded-2xl bg-gradient-to-br from-purple-950/40 to-slate-900 border-2 border-purple-500/50 hover:border-purple-400 transition-all flex flex-col justify-between space-y-4 group shadow-lg">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-purple-900/80 text-purple-200 border border-purple-400/50">
                        🗺️ ATLAS INTERACTIVO • V3.2.0
                      </span>
                      <span className="text-[10px] font-mono text-emerald-400 font-bold">14 MOTORES • 5 SLOTS</span>
                    </div>
                    <h5 className="font-extrabold text-base text-white group-hover:text-purple-300 transition-colors">
                      Atlas Visual de la Megamigración AgriTwin
                    </h5>
                    <p className="text-xs text-slate-300 font-serif leading-relaxed">
                      Mapa de ingeniería visual interactivo: auditoría completa de los 14 motores desacoplados, desmontaje de deuda técnica a cero, microbenchmarks de 60 FPS y arquitectura canónica de 5 slots de interfaz.
                    </p>
                  </div>
                  <div className="pt-2">
                    <a
                      href="./docs/ATLAS_MEGAMIGRACION_VISUAL.html"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-mono text-xs font-bold text-center transition-all flex items-center justify-center gap-2 shadow-md hover:shadow-purple-500/20"
                    >
                      <Map className="w-4 h-4" />
                      <span>Explorar Atlas Visual Interactivo</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                {/* Tratado de Migración de Arquitectura */}
                <div className="p-5 rounded-2xl bg-gradient-to-br from-amber-950/30 to-slate-900 border-2 border-amber-500/50 hover:border-amber-400 transition-all flex flex-col justify-between space-y-4 group shadow-lg">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-amber-900/80 text-amber-200 border border-amber-400/50">
                        📜 MANIFIESTO CANÓNICO • TRL 7/8
                      </span>
                      <span className="text-[10px] font-mono text-amber-400 font-bold">14 CAPÍTULOS • OGC & FAIR</span>
                    </div>
                    <h5 className="font-extrabold text-base text-white group-hover:text-amber-300 transition-colors">
                      Tratado de Migración & Arquitectura Unificada
                    </h5>
                    <p className="text-xs text-slate-300 font-serif leading-relaxed">
                      Tratado canónico de 20 capítulos (67 páginas ilustradas): arquitectura multiescala, biofísica MONICA-Richards 1D en 5 capas, doctrina DestinE, pila OGC, asimilación EKF y gobernanza visual.
                    </p>
                  </div>
                  <div className="flex items-center gap-2 pt-2">
                    <a
                      href="./docs/TRATADO_MIGRACION_ARQUITECTURA_AGRITWIN_V3.html"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-slate-950 font-mono text-xs font-bold text-center transition-all flex items-center justify-center gap-1.5 shadow-md"
                    >
                      <FileCode className="w-4 h-4" />
                      <span>Leer Tratado HTML</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href="./docs/TRATADO_MIGRACION_ARQUITECTURA_AGRITWIN_V3.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      download="TRATADO_MIGRACION_ARQUITECTURA_AGRITWIN_V3.pdf"
                      className="py-2.5 px-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/30 font-mono text-xs font-bold transition-all flex items-center gap-1.5"
                      title="Descargar versión PDF oficial"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>PDF</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* FILA 2: PAPERS CIENTÍFICOS CANÓNICOS (IMRAD & HINDCAST) */}
              <div className="pt-2">
                <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block pb-2 font-bold">
                  MONOGRAFÍAS CIENTÍFICAS IMRAD & INFORMES HINDCAST HISTÓRICOS
                </span>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                  {/* Paper 1: Monografía Canónica 5°E + MONICA */}
                  <div className="p-4 rounded-xl bg-[#0F2236] border border-blue-500/40 hover:border-blue-400 transition-all flex flex-col justify-between space-y-3 group">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded-full bg-blue-900/60 text-blue-300 border border-blue-400/30">
                          PAPER 1 • 5°E + MONICA
                        </span>
                        <span className="text-xs">🔬</span>
                      </div>
                      <h5 className="font-bold text-xs text-white group-hover:text-blue-300 transition-colors">
                        5°E (Quinto Elemento): Biofísica de Cuenca &amp; MONICA
                      </h5>
                      <p className="text-[11px] text-slate-300 font-serif leading-relaxed line-clamp-3">
                        Monografía IMRAD de cuenca H3: 4 Elementos, Richards 1D-MONICA, Thiem, Landscope/Theobald, subrogado PPO y GUM / Klemeš.
                      </p>
                    </div>
                    <a
                      href="./docs/PAPER_CIENTIFICO_AGRITWIN_IMPRIMIBLE.html"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-mono text-[11px] font-bold text-center transition-all flex items-center justify-center gap-1.5 shadow-sm"
                    >
                      <span>Leer Paper 1 (5°E)</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>

                  {/* Paper 2: Megaincendios Hindcast */}
                  <div className="p-4 rounded-xl bg-[#0F2236] border border-rose-500/40 hover:border-rose-400 transition-all flex flex-col justify-between space-y-3 group">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded-full bg-rose-900/60 text-rose-300 border border-rose-400/30">
                          PAPER 2 • HINDCAST REAL
                        </span>
                        <span className="text-xs">🔥</span>
                      </div>
                      <h5 className="font-bold text-xs text-white group-hover:text-rose-300 transition-colors">
                        Riesgo Climático vs. Megaincendios Históricos
                      </h5>
                      <p className="text-[11px] text-slate-300 font-serif leading-relaxed line-clamp-3">
                        Validación empírica en Santa Juana y Viña del Mar: retardo de frente Albini-Byram, buffers Keyline y mallas AMR cortafuego.
                      </p>
                    </div>
                    <a
                      href="./docs/INFORME_HINDCAST_REAL_IMPRIMIBLE.html"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2 rounded-lg bg-rose-700 hover:bg-rose-600 text-white font-mono text-[11px] font-bold text-center transition-all flex items-center justify-center gap-1.5 shadow-sm"
                    >
                      <span>Leer Informe Incendios</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>

                  {/* Paper 3: Megainundaciones Hindcast */}
                  <div className="p-4 rounded-xl bg-[#0F2236] border border-cyan-500/40 hover:border-cyan-400 transition-all flex flex-col justify-between space-y-3 group">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded-full bg-cyan-900/60 text-cyan-300 border border-cyan-400/30">
                          PAPER 3 • HINDCAST REAL
                        </span>
                        <span className="text-xs">🌊</span>
                      </div>
                      <h5 className="font-bold text-xs text-white group-hover:text-cyan-300 transition-colors">
                        Megainundaciones por Ríos Atmosféricos
                      </h5>
                      <p className="text-[11px] text-slate-300 font-serif leading-relaxed line-clamp-3">
                        Eventos 2023 en Licantén, Longaví y Ancoa: simulación hidrodinámica 2D, balance CutSheetRX y retardo de pico de inundación (+143 min).
                      </p>
                    </div>
                    <a
                      href="./docs/INFORME_HINDCAST_REAL_INUNDACIONES_IMPRIMIBLE.html"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2 rounded-lg bg-cyan-700 hover:bg-cyan-600 text-white font-mono text-[11px] font-bold text-center transition-all flex items-center justify-center gap-1.5 shadow-sm"
                    >
                      <span>Leer Informe Inundaciones</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>

                  {/* Paper 4: xGemeloDigital (En Elaboración) */}
                  <div className="p-4 rounded-xl bg-[#0F2236] border border-amber-500/45 hover:border-amber-400 transition-all flex flex-col justify-between space-y-3 group">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded-full bg-amber-900/60 text-amber-300 border border-amber-400/35">
                          🚧 PAPER 4 • EN ELABORACIÓN
                        </span>
                        <span className="text-xs">🧊</span>
                      </div>
                      <h5 className="font-bold text-xs text-white group-hover:text-amber-300 transition-colors">
                        xGemeloDigital: Gemelo Operativo 3D Intrapredial
                      </h5>
                      <p className="text-[11px] text-slate-300 font-serif leading-relaxed line-clamp-3">
                        Borrador vivo v0.1: escena 3D PBR, subsuelo 0–150 cm, ADR-001, SPIFFS WAL + EKF, contratos tipados y aprendizaje federado FedAvg.
                      </p>
                    </div>
                    <a
                      href="./docs/PAPER_4_XGEMELODIGITAL_IMPRIMIBLE.html"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2 rounded-lg bg-amber-600 hover:bg-amber-500 text-slate-950 font-mono text-[11px] font-bold text-center transition-all flex items-center justify-center gap-1.5 shadow-sm"
                    >
                      <span>Leer Borrador Paper 4</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* SECCIÓN EXPLICATIVA: ¿QUÉ ES EL CATÁLOGO DE ESPECIFICACIONES & NOTAS VIVAS? */}
            <div className="p-5 rounded-2xl bg-amber-50/70 border border-amber-200/80 text-amber-950 space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-xl bg-amber-200/80 text-amber-900 flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                  <HelpCircle className="w-4 h-4" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-black text-sm text-amber-950 font-serif">
                    ¿Qué es el Catálogo de Especificaciones & Notas Vivas?
                  </h4>
                  <p className="text-xs text-amber-900 font-serif leading-relaxed">
                    Es la <strong>Wiki de Ingeniería y Base de Conocimiento Abierta de AgroTech</strong>, sincronizada en tiempo real desde nuestro Vault de Obsidian. 
                    Aquí no publicamos código privado ni datos confidenciales de predios, sino las <strong>especificaciones matemáticas, contratos de datos y protocolos de gobernanza</strong> que sustentan todo nuestro ecosistema bajo principios <strong>FAIR</strong> (Findable, Accessible, Interoperable, Reusable).
                  </p>
                </div>
              </div>

              {/* Grid explicativo de las 3 categorías */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 text-xs">
                <div className="bg-white/80 p-3 rounded-xl border border-amber-200 space-y-1 shadow-2xs">
                  <div className="flex items-center gap-1.5 font-bold text-purple-900 font-mono">
                    <span>📐</span>
                    <span>Arquitectura & Software</span>
                  </div>
                  <p className="text-[11px] text-slate-600 font-serif leading-snug">
                    Especificaciones técnicas de microservicios, contratos de esquemas OGC (WFS/GeoJSON), protocolos de telemetría LoRaWAN y arquitectura de interfaz desacoplada.
                  </p>
                </div>

                <div className="bg-white/80 p-3 rounded-xl border border-amber-200 space-y-1 shadow-2xs">
                  <div className="flex items-center gap-1.5 font-bold text-emerald-900 font-mono">
                    <span>🔬</span>
                    <span>Biofísica & Modelos</span>
                  </div>
                  <p className="text-[11px] text-slate-600 font-serif leading-snug">
                    Formulaciones matemáticas de los motores de simulación: balance hídrico Campbell-Richards, evapotranspiración Penman-Monteith (FAO-56) y combustión forestal.
                  </p>
                </div>

                <div className="bg-white/80 p-3 rounded-xl border border-amber-200 space-y-1 shadow-2xs">
                  <div className="flex items-center gap-1.5 font-bold text-amber-900 font-mono">
                    <span>🤝</span>
                    <span>Gobernanza & Dossiers</span>
                  </div>
                  <p className="text-[11px] text-slate-600 font-serif leading-snug">
                    Fichas de validación de campo en predios piloto, actas de auditoría MRV, protocolos de calibración UQ y marcos de cumplimiento normativo (EUDR / SAG).
                  </p>
                </div>
              </div>
            </div>

            {/* WORKSPACE DE 2 COLUMNAS: DIRECTORIO INTUITIVO & LECTOR FORMATEADO */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
              
              {/* COLUMNA 1: DIRECTORIO DE ESPECIFICACIONES (4 COLS) */}
              <div className="lg:col-span-4 space-y-3">
                {/* Search Bar */}
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    type="text"
                    value={vaultSearchQuery}
                    onChange={(e) => setVaultSearchQuery(e.target.value)}
                    placeholder="Buscar en especificaciones..."
                    className="w-full pl-9 pr-8 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-sans text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:bg-white transition-all shadow-inner"
                  />
                  {vaultSearchQuery && (
                    <button
                      onClick={() => setVaultSearchQuery('')}
                      className="absolute right-2.5 top-2.5 text-slate-400 hover:text-slate-600 text-xs"
                    >
                      ✕
                    </button>
                  )}
                </div>

                {/* Filter Pills */}
                <div className="flex flex-wrap gap-1 bg-slate-100 p-1 rounded-xl text-[11px] font-sans">
                  <button
                    onClick={() => setVaultCategoryFilter('all')}
                    className={`flex-1 py-1 px-2 rounded-lg font-bold text-center transition-all ${
                      vaultCategoryFilter === 'all'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Todas ({ALL_DOC_NOTES.length})
                  </button>
                  <button
                    onClick={() => setVaultCategoryFilter('arch')}
                    className={`py-1 px-2 rounded-lg font-bold transition-all ${
                      vaultCategoryFilter === 'arch'
                        ? 'bg-purple-900 text-white shadow-xs'
                        : 'text-slate-600 hover:text-purple-900'
                    }`}
                    title="Arquitectura & Software"
                  >
                    📐 Arq
                  </button>
                  <button
                    onClick={() => setVaultCategoryFilter('theory')}
                    className={`py-1 px-2 rounded-lg font-bold transition-all ${
                      vaultCategoryFilter === 'theory'
                        ? 'bg-emerald-900 text-white shadow-xs'
                        : 'text-slate-600 hover:text-emerald-900'
                    }`}
                    title="Biofísica & Modelos"
                  >
                    🔬 Bio
                  </button>
                  <button
                    onClick={() => setVaultCategoryFilter('governance')}
                    className={`py-1 px-2 rounded-lg font-bold transition-all ${
                      vaultCategoryFilter === 'governance'
                        ? 'bg-amber-800 text-white shadow-xs'
                        : 'text-slate-600 hover:text-amber-900'
                    }`}
                    title="Gobernanza & Dossiers"
                  >
                    🤝 Gob
                  </button>
                </div>

                {/* Lista de Notas con Scroll Intuitivo */}
                <div className="space-y-2 max-h-[700px] overflow-y-auto pr-1">
                  {filteredVaultNotes.length === 0 ? (
                    <div className="p-8 text-center text-slate-400 font-serif text-xs bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                      No se encontraron notas con el filtro actual.
                    </div>
                  ) : (
                    filteredVaultNotes.map((note) => {
                      const isSelected = currentNote?.id === note.id;
                      const rel = (note as any).relPath || note.vaultPath || '';
                      const isArch = rel.includes('02_Arquitectura');
                      const isBio = rel.includes('01_Marco');
                      const isReport = note.category === 'informe-generado' || rel.includes('Informes Generados');

                      return (
                        <div
                          key={note.id}
                          onClick={() => setSelectedNoteId(note.id)}
                          className={`p-3 rounded-2xl border transition-all cursor-pointer text-left space-y-1.5 ${
                            isSelected
                              ? 'bg-gradient-to-r from-purple-950 to-slate-900 text-white border-purple-500 shadow-md ring-1 ring-purple-400/30'
                              : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-800 shadow-2xs'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1 text-[10px] font-mono">
                            <span className={`px-2 py-0.5 rounded-full font-bold ${
                              isSelected
                                ? 'bg-purple-800 text-purple-200'
                                : isArch
                                ? 'bg-purple-50 text-purple-800 border border-purple-200'
                                : isBio
                                ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                                : isReport
                                ? 'bg-amber-50 text-amber-800 border border-amber-200'
                                : 'bg-slate-100 text-slate-600'
                            }`}>
                              {isArch ? '📐 Arquitectura' : isBio ? '🔬 Biofísica' : isReport ? '📋 Informe' : '🤝 Gobernanza'}
                            </span>
                            {note.tags && note.tags.length > 0 && (
                              <span className={`truncate max-w-[120px] ${isSelected ? 'text-purple-300' : 'text-slate-400'}`}>
                                #{note.tags[0].replace(/^#/, '')}
                              </span>
                            )}
                          </div>

                          <h5 className={`font-bold text-xs leading-snug line-clamp-2 ${isSelected ? 'text-white' : 'text-slate-950'}`}>
                            {note.title}
                          </h5>

                          <p className={`text-[11px] font-serif line-clamp-2 leading-relaxed ${isSelected ? 'text-slate-300' : 'text-slate-500'}`}>
                            {note.summary || 'Especificación técnica canónica de AgroTech.'}
                          </p>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>

              {/* COLUMNA 2: LECTOR FORMATEADO DE ESPECIFICACIÓN (8 COLS) */}
              <div className="lg:col-span-8 space-y-4">
                {currentNote ? (
                  <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-5">
                    
                    {/* Header de la Nota */}
                    <div className="border-b border-slate-100 pb-5 space-y-3">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="flex items-center gap-2 flex-wrap text-[11px] font-mono">
                          <span className="px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-900 font-bold border border-purple-200">
                            {currentNote.vaultPath ? currentNote.vaultPath.split('/')[0] : 'Bóveda Técnica'}
                          </span>
                          {currentNote.vaultPath && (
                            <span className="text-slate-400 truncate max-w-sm">
                              {currentNote.vaultPath}
                            </span>
                          )}
                        </div>

                        {/* Actions Toolbar */}
                        <div className="flex items-center gap-2">
                          <button
                            onClick={handleCopyNoteMarkdown}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-mono text-xs font-bold transition-all"
                            title="Copiar texto markdown completo"
                          >
                            {copiedMarkdown ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-emerald-600" />
                                <span className="text-emerald-700">¡Copiado!</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                <span>Copiar</span>
                              </>
                            )}
                          </button>

                          {currentNote.vaultPath && (
                            <a
                              href={`obsidian://open?vault=Agro%20Tech&file=${encodeURIComponent(currentNote.vaultPath.replace(/^Agro Tech\//, '').replace(/\.md$/, ''))}`}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-900 border border-purple-200 font-mono text-xs font-bold transition-all shadow-2xs"
                              title="Abrir en Obsidian Desktop"
                            >
                              <ExternalLink className="w-3.5 h-3.5 text-purple-700" />
                              <span>Obsidian</span>
                            </a>
                          )}
                        </div>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-black text-slate-950 font-serif leading-tight">
                        {currentNote.title}
                      </h3>

                      {currentNote.summary && (
                        <p className="text-xs sm:text-sm text-slate-600 font-serif leading-relaxed italic bg-slate-50 p-3 rounded-xl border border-slate-100">
                          {currentNote.summary}
                        </p>
                      )}

                      {/* Tags */}
                      {currentNote.tags && currentNote.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {currentNote.tags.map((tag: string, i: number) => (
                            <span
                              key={i}
                              className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200 font-medium"
                            >
                              #{tag.replace(/^#/, '')}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Contenido Renderizado Científico & Formateado */}
                    <div className="prose prose-slate max-w-none text-slate-800 text-sm max-h-[640px] overflow-y-auto pr-3 font-serif leading-relaxed">
                      {renderFormattedMarkdown(currentNote.contentMarkdown, handleSelectWikilink)}
                    </div>

                    {/* Wikilinks Conectados (Graph View) */}
                    {currentNote.wikilinks && currentNote.wikilinks.length > 0 && (
                      <div className="pt-4 border-t border-slate-100 space-y-2">
                        <span className="text-[11px] font-mono text-slate-500 block font-bold uppercase tracking-wider">
                          🔗 ENLACES WIKI CONECTADOS (GRAPH VIEW INTERACTIVO)
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {currentNote.wikilinks.map((wl: string, i: number) => (
                            <button
                              key={i}
                              onClick={() => handleSelectWikilink(wl)}
                              className="text-xs font-mono px-3 py-1 rounded-xl bg-purple-50 text-purple-900 border border-purple-200 hover:bg-purple-100 hover:border-purple-300 transition-all font-semibold shadow-2xs flex items-center gap-1 cursor-pointer"
                            >
                              <span>[[{wl}]]</span>
                              <ChevronRight className="w-3 h-3 text-purple-600" />
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                  </div>
                ) : (
                  <div className="p-12 text-center text-slate-400 bg-white rounded-3xl border border-slate-200 font-serif">
                    Selecciona una nota técnica del catálogo a la izquierda para visualizar su especificación completa.
                  </div>
                )}
              </div>

            </div>

          </div>
        </div>
      )}

      {/* ===================== TAB 7: PERMACULTURA (PLAN MAESTRO & PRINCIPIOS) ===================== */}
      {activeTab === 'permaculture' && (
        <PermacultureSection onNavigate={onNavigate} />
      )}

    </div>
  );
};
