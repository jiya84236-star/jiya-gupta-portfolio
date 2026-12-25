import { useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, Cpu, Layers, Search, Sparkles, TrendingUp } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const ICON_MAP = {
  sparkles: Sparkles,
  search: Search,
  trending: TrendingUp,
  activity: Activity,
  cpu: Cpu,
};

const PASTEL_BY_ID = {
  'social-content': {
    card: 'bg-[#F8DDE5]/75 border-[#EFC9D5]',
    icon: 'bg-white text-[#8A4B62]',
    badge: 'bg-white/80 text-[#8A4B62] border-[#EFC9D5]',
    tag: 'bg-white/80 text-[#353344] border-[#EFC9D5] hover:bg-[#8A4B62] hover:text-white hover:border-[#8A4B62]',
    activePill: 'bg-[#F8DDE5] text-[#6D3B4F] border-[#E5B8C7]',
  },
  'seo-organic': {
    card: 'bg-[#DDF1E5]/75 border-[#C4E2D0]',
    icon: 'bg-white text-[#3A6B52]',
    badge: 'bg-white/80 text-[#3A6B52] border-[#C4E2D0]',
    tag: 'bg-white/80 text-[#353344] border-[#C4E2D0] hover:bg-[#3A6B52] hover:text-white hover:border-[#3A6B52]',
    activePill: 'bg-[#DDF1E5] text-[#2F5943] border-[#B6DAC4]',
  },
  'performance-marketing': {
    card: 'bg-[#DCEBFA]/80 border-[#C3DAF2]',
    icon: 'bg-white text-[#3C5F86]',
    badge: 'bg-white/80 text-[#3C5F86] border-[#C3DAF2]',
    tag: 'bg-white/80 text-[#353344] border-[#C3DAF2] hover:bg-[#3C5F86] hover:text-white hover:border-[#3C5F86]',
    activePill: 'bg-[#DCEBFA] text-[#2F4E70] border-[#B3CEF0]',
  },
  'analytics-tracking': {
    card: 'bg-[#E6DDF5]/80 border-[#D5C6EC]',
    icon: 'bg-white text-[#5D4570]',
    badge: 'bg-white/80 text-[#5D4570] border-[#D5C6EC]',
    tag: 'bg-white/80 text-[#353344] border-[#D5C6EC] hover:bg-[#5D4570] hover:text-white hover:border-[#5D4570]',
    activePill: 'bg-[#E6DDF5] text-[#4C365E] border-[#C7B5E6]',
  },
  'ai-crm-automation': {
    card: 'bg-[#FFF1CC]/80 border-[#EFE0AE]',
    icon: 'bg-white text-[#7D6122]',
    badge: 'bg-white/80 text-[#7D6122] border-[#EFE0AE]',
    tag: 'bg-white/80 text-[#353344] border-[#EFE0AE] hover:bg-[#7D6122] hover:text-white hover:border-[#7D6122]',
    activePill: 'bg-[#FFF1CC] text-[#664E1B] border-[#E7D394]',
  },
};

export default function Skills() {
  const [selectedId, setSelectedId] = useState('all');

  const visibleCategories =
    selectedId === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedId);

  return (
    <section
      id="skills"
      className="relative py-20 sm:py-28 bg-gradient-to-b from-[#FFFDF8] via-[#FAF6FC] to-[#FFFDF8] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 right-0 h-72 w-72 rounded-full bg-[#DCEBFA]/55 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 left-0 h-72 w-72 rounded-full bg-[#F8DDE5]/55 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#E6DDF5]/80 border border-[#D4C6EC] px-3.5 py-1 text-xs font-semibold text-[#5D4570]">
              <Layers className="h-3.5 w-3.5" />
              Core Competencies
            </div>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#353344]">
              Skills &amp; <span className="italic font-semibold text-[#6B4C7A]">Expertise</span>
            </h2>
            <p className="mt-3 text-[15px] sm:text-base text-[#5A576B] leading-relaxed">
              Practical fluency across strategy, organic search, paid acquisition, tracking foundations, and AI-enabled marketing workflows.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedId('all')}
              className={`rounded-full px-4 py-2 text-xs font-semibold border transition-all cursor-pointer ${
                selectedId === 'all'
                  ? 'bg-[#353344] text-[#FFFDF8] border-[#353344] shadow-xs'
                  : 'bg-white/90 border-[#E6DDF5] text-[#5A576B] hover:border-[#C8B8EA] hover:text-[#353344]'
              }`}
            >
              All ({SKILL_CATEGORIES.length})
            </button>
            {SKILL_CATEGORIES.map((cat) => {
              const p = PASTEL_BY_ID[cat.id];
              const isActive = selectedId === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedId(cat.id)}
                  className={`rounded-full px-3.5 py-2 text-xs font-semibold border transition-all cursor-pointer ${
                    isActive
                      ? `${p.activePill} shadow-xs`
                      : 'bg-white/90 border-[#E6DDF5] text-[#5A576B] hover:border-[#C8B8EA] hover:text-[#353344]'
                  }`}
                >
                  {cat.shortTitle}
                </button>
              );
            })}
          </div>
        </motion.div>

        <div
          className={`mt-12 grid gap-6 ${
            visibleCategories.length === 1
              ? 'grid-cols-1 max-w-3xl'
              : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-6'
          }`}
        >
          {visibleCategories.map((category, idx) => {
            const Icon = ICON_MAP[category.icon] || Sparkles;
            const style = PASTEL_BY_ID[category.id] || PASTEL_BY_ID['social-content'];
            const lgSpan =
              visibleCategories.length === 1
                ? ''
                : idx < 3
                ? 'lg:col-span-2'
                : 'lg:col-span-3';

            return (
              <motion.article
                key={category.id}
                layout
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                whileHover={{ y: -5 }}
                className={`${lgSpan} group rounded-[2rem] border ${style.card} p-6 sm:p-7 shadow-pastel shadow-pastel-hover transition-all duration-300`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div
                    className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${style.icon} shadow-xs transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <span
                    className={`rounded-full border px-3 py-1 text-[11px] font-semibold ${style.badge}`}
                  >
                    {category.skills.length} skills
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl sm:text-[1.35rem] font-bold text-[#353344] leading-snug">
                  {category.title}
                </h3>
                <p className="mt-2 text-sm text-[#4E4A5F] leading-relaxed">{category.summary}</p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`inline-flex items-center rounded-full border px-3 py-1.5 text-xs font-medium transition-all duration-200 cursor-default ${style.tag}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
