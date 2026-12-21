import React, { useMemo, useState } from 'react';
import {
  Newspaper,
  Clock,
  Quote,
  X,
  Share2,
  Sprout,
  ArrowRight,
} from 'lucide-react';
import { NEWS_ITEMS } from '../data/mockData';

const CATEGORIES = [
  'Todas',
  'Temporada y Cosechas',
  'Historias de Predio',
  'Logística y Acopio',
  'Impacto Regional',
];

export default function NewsFeedView({ onViewProducerCatalog }) {
  const [selectedCategory, setSelectedCategory] = useState('Todas');
  const [activeArticle, setActiveArticle] = useState(null);

  const heroNews = useMemo(
    () => NEWS_ITEMS.find((n) => n.isHero) || NEWS_ITEMS[0],
    []
  );

  const feedItems = useMemo(() => {
    return NEWS_ITEMS.filter((item) => {
      if (selectedCategory === 'Todas') return !item.isHero;
      return item.category === selectedCategory;
    });
  }, [selectedCategory]);

  function shareOnWhatsApp(article) {
    const msg = encodeURIComponent(
      `🌱 BioMercado O’Higgins: "${article.title}" — ${article.excerpt}`
    );
    window.open(`https://wa.me/?text=${msg}`, '_blank', 'noopener,noreferrer');
  }

  return (
    <div className="space-y-6">
      {/* Cabecera y Filtros */}
      <section className="bg-white rounded-2xl border border-[#1B4332]/15 p-5 shadow-sm space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#BC6C25]">
              <Newspaper className="w-4 h-4" />
              Boletín Territorial · PRODESAL · INDAP · FUCOA · Mesa Regional de Agroecología
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#1B4332] mt-1">
              Noticias y Comunidad Agroecológica de O’Higgins
            </h2>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 pt-1">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
                selectedCategory === cat
                  ? 'bg-[#1B4332] text-white border-[#1B4332]'
                  : 'bg-[#FAF8F5] text-[#1F2937] border-[#1B4332]/15 hover:bg-[#1B4332]/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Hero News Card */}
      {selectedCategory === 'Todas' && heroNews && (
        <article
          onClick={() => setActiveArticle(heroNews)}
          className="cursor-pointer bg-[#1B4332] text-[#FAF8F5] rounded-2xl overflow-hidden shadow-sm border border-[#1B4332] grid grid-cols-1 lg:grid-cols-12"
        >
          <div className="lg:col-span-5 h-52 lg:h-auto">
            <img
              src={heroNews.image}
              alt={heroNews.title}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-7 p-5 sm:p-6 flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs">
                <span className="px-2.5 py-1 rounded-full bg-[#BC6C25] text-white font-bold">
                  Hito Colectivo · {heroNews.category}
                </span>
                <span className="opacity-80 inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> {heroNews.readTime}
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold leading-snug">
                {heroNews.title}
              </h3>
              <p className="text-sm text-[#FAF8F5]/85 leading-relaxed">
                {heroNews.excerpt}
              </p>
            </div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300">
              Leer nota completa <ArrowRight className="w-4 h-4" />
            </div>
          </div>
        </article>
      )}

      {/* Feed de Tarjetas */}
      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {feedItems.map((item) => (
          <article
            key={item.id}
            onClick={() => setActiveArticle(item)}
            className="cursor-pointer bg-white rounded-2xl border border-[#1B4332]/15 overflow-hidden shadow-sm hover:border-[#2D6A4F] transition-colors flex flex-col justify-between"
          >
            <div>
              <div className="h-44 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4 space-y-2">
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#2D6A4F]/15 text-[#1B4332] font-bold">
                    {item.category}
                  </span>
                  <span className="text-[#1F2937]/65 inline-flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {item.readTime}
                  </span>
                </div>
                <h3 className="text-base font-extrabold text-[#1F2937] leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs text-[#1F2937]/75 leading-relaxed">
                  {item.excerpt}
                </p>
              </div>
            </div>
            <div className="px-4 pb-4 pt-1 flex items-center justify-between text-xs font-bold text-[#BC6C25]">
              <span>{item.date}</span>
              <span className="inline-flex items-center gap-1">
                Leer más <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </article>
        ))}
      </section>

      {/* Modal/Drawer de Lectura Editorial */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 bg-[#1F2937]/60 flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setActiveArticle(null)}
        >
          <div
            className="bg-[#FAF8F5] w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-t-2xl sm:rounded-2xl border border-[#1B4332]/20 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-52 sm:h-60">
              <img
                src={activeArticle.image}
                alt={activeArticle.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Cerrar lectura"
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-[#1F2937]/80 text-white flex items-center justify-center hover:bg-[#1F2937]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="px-2.5 py-1 rounded-full bg-[#1B4332] text-white font-bold">
                  {activeArticle.category}
                </span>
                <span className="text-[#1F2937]/70 font-semibold">
                  {activeArticle.date} · {activeArticle.readTime} de lectura
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-extrabold text-[#1B4332] leading-snug">
                {activeArticle.title}
              </h3>

              <p className="text-sm sm:text-base text-[#1F2937] leading-relaxed">
                {activeArticle.fullText}
              </p>

              <blockquote className="bg-white rounded-2xl p-4 border-l-4 border-[#BC6C25] space-y-1">
                <div className="flex items-start gap-2 text-sm font-semibold text-[#1F2937] italic">
                  <Quote className="w-4 h-4 text-[#BC6C25] shrink-0 mt-1" />
                  <span>{activeArticle.quote}</span>
                </div>
                <div className="text-xs font-bold text-[#2D6A4F] pl-6">
                  — {activeArticle.quoteAuthor}
                </div>
              </blockquote>

              <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
                {activeArticle.producerId && (
                  <button
                    type="button"
                    onClick={() => {
                      onViewProducerCatalog(activeArticle.producerId);
                      setActiveArticle(null);
                    }}
                    className="flex-1 min-h-[48px] px-4 py-2.5 rounded-2xl bg-[#1B4332] hover:bg-[#2D6A4F] text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2"
                  >
                    <Sprout className="w-4 h-4" />
                    Ver productos de este predio en el catálogo
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => shareOnWhatsApp(activeArticle)}
                  className="min-h-[48px] px-4 py-2.5 rounded-2xl bg-[#BC6C25] hover:opacity-95 text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2"
                >
                  <Share2 className="w-4 h-4" />
                  Compartir por WhatsApp
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
