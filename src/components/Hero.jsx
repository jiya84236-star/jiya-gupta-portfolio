import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  Layers,
  MapPin,
  Search,
  Share2,
  Sparkles,
  Target,
  TrendingUp,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const DASHBOARD_TABS = [
  {
    id: 'seo',
    label: 'SEO & Intent',
    icon: Search,
    headline: '100-Keyword Research Architecture',
    subtitle: 'Organized by search intent & E-E-A-T relevance',
    rows: [
      { label: 'Informational Intent', note: 'Guides & Pillar Content', pct: '80%', grad: 'from-[#C8B8EA] to-[#E6DDF5]' },
      { label: 'Commercial Intent', note: 'Comparison & Solutions', pct: '62%', grad: 'from-[#A9CCE8] to-[#DCEBFA]' },
      { label: 'Local Intent', note: 'Regional Queries', pct: '48%', grad: 'from-[#A9D5BC] to-[#DDF1E5]' },
    ],
    tags: [
      { label: 'Crawlability', bg: 'bg-[#DDF1E5] text-[#3A6B52]' },
      { label: 'Core Web Vitals', bg: 'bg-[#DCEBFA] text-[#3C5F86]' },
      { label: 'XML Sitemap', bg: 'bg-[#E6DDF5] text-[#5D4570]' },
      { label: 'robots.txt', bg: 'bg-[#FFF1CC] text-[#7D6122]' },
    ],
  },
  {
    id: 'social',
    label: 'Social Sprint',
    icon: Share2,
    headline: 'Content Repurposing Pipeline',
    subtitle: '1 E-E-A-T article → 10+ platform-native assets',
    rows: [
      { label: 'Instagram Carousels', note: 'AIDA & PAS Frameworks', pct: '84%', grad: 'from-[#EAB9CA] to-[#F8DDE5]' },
      { label: 'Short-Form Scripts', note: '7-Day Sprint Formats', pct: '70%', grad: 'from-[#C8B8EA] to-[#E6DDF5]' },
      { label: 'Newsletter Asset', note: 'Email Digest Adaptation', pct: '56%', grad: 'from-[#F5DA95] to-[#FFF1CC]' },
    ],
    tags: [
      { label: 'Content Calendar', bg: 'bg-[#F8DDE5] text-[#8A4B62]' },
      { label: 'Buyer Personas', bg: 'bg-[#E6DDF5] text-[#5D4570]' },
      { label: 'AIDA / PAS', bg: 'bg-[#FFF1CC] text-[#7D6122]' },
      { label: 'Daily Tracking', bg: 'bg-[#DDF1E5] text-[#3A6B52]' },
    ],
  },
  {
    id: 'ads',
    label: 'Ads & GTM',
    icon: Target,
    headline: 'Measurement & Funnel Architecture',
    subtitle: 'Verified tracking tags across paid & organic channels',
    rows: [
      { label: 'GA4 Events via GTM', note: 'Structured Setup', pct: '86%', grad: 'from-[#A9CCE8] to-[#DCEBFA]' },
      { label: 'Meta Pixel & Retargeting', note: 'Preview Mode Verified', pct: '72%', grad: 'from-[#EAB9CA] to-[#F8DDE5]' },
      { label: 'Looker Studio Layer', note: 'Unified KPI View', pct: '60%', grad: 'from-[#C8B8EA] to-[#E6DDF5]' },
    ],
    tags: [
      { label: 'Meta Ads', bg: 'bg-[#DCEBFA] text-[#3C5F86]' },
      { label: 'Google Ads', bg: 'bg-[#DDF1E5] text-[#3A6B52]' },
      { label: 'UTM Tracking', bg: 'bg-[#E6DDF5] text-[#5D4570]' },
      { label: 'Lead Scoring', bg: 'bg-[#FFF1CC] text-[#7D6122]' },
    ],
  },
];

const ROLE_COLORS = [
  'bg-[#353344] text-[#FFFDF8] border-[#353344]',
  'bg-[#F8DDE5]/85 text-[#6D3B4F] border-[#EFC9D5]',
  'bg-[#DCEBFA]/85 text-[#345478] border-[#C5DCF3]',
  'bg-[#E6DDF5]/90 text-[#543F66] border-[#D4C6EC]',
];

export default function Hero() {
  const [activeTab, setActiveTab] = useState('seo');
  const currentTab = DASHBOARD_TABS.find((t) => t.id === activeTab) ?? DASHBOARD_TABS[0];

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28 bg-hero-pastel"
    >
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, -14, 0], rotate: [0, 6, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-24 left-[6%] h-40 w-40 rounded-full bg-[#F8DDE5]/70 blur-2xl"
      />
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, 16, 0], rotate: [0, -5, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-28 right-[7%] h-52 w-52 rounded-full bg-[#E6DDF5]/80 blur-2xl"
      />
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
        className="pointer-events-none absolute bottom-16 left-[42%] h-28 w-28 rounded-full bg-[#FFF1CC]/65 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute -top-20 -right-20 h-96 w-96 rounded-full border border-[#5D4570]/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute bottom-12 -left-16 h-64 w-64 rounded-full border border-[#8A4B62]/12"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-[#FFFDF8] to-transparent"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="inline-flex flex-wrap items-center gap-2 rounded-full bg-white/80 border border-[#E6DDF5] px-4 py-1.5 shadow-xs backdrop-blur-md"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#8A4B62]" />
              <span className="font-accent text-[11.5px] font-semibold text-[#353344]">
                Digital Marketing Portfolio
              </span>
              <span className="hidden sm:inline text-[#D4C6EC]">•</span>
              <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-medium text-[#5A576B]">
                <MapPin className="h-3 w-3 text-[#6B4C7A]" />
                Varanasi, India
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: 'easeOut' }}
              className="mt-7 font-display text-[2.85rem] leading-[1.06] font-bold text-[#353344] sm:text-[3.5rem] lg:text-[3.85rem]"
            >
              Hi, I&apos;m{' '}
              <span className="italic font-semibold text-pastel-editorial">
                Jiya Gupta.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease: 'easeOut' }}
              className="mt-4 font-display italic text-lg sm:text-[1.35rem] font-medium text-[#6B4C7A] leading-snug"
            >
              {PROFILE.heroTagline}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2, ease: 'easeOut' }}
              className="mt-5 max-w-xl text-[15px] sm:text-base leading-relaxed text-[#5A576B]"
            >
              {PROFILE.heroSubheading}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.26, ease: 'easeOut' }}
              className="mt-6 flex flex-wrap gap-2"
            >
              {PROFILE.roles.map((role, idx) => (
                <span
                  key={role}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium backdrop-blur-sm transition-transform duration-200 hover:-translate-y-0.5 ${ROLE_COLORS[idx]}`}
                >
                  {idx === 3 && <Sparkles className="h-3 w-3 text-[#6B4C7A]" />}
                  {role}
                </span>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.34, ease: 'easeOut' }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <button
                type="button"
                onClick={() => scrollTo('projects')}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#353344] px-7 py-3.5 text-sm font-semibold text-[#FFFDF8] shadow-[0_14px_28px_-12px_rgba(53,51,68,0.45)] transition-all duration-250 hover:bg-[#5D4570] hover:-translate-y-0.5 cursor-pointer"
              >
                Explore My Work
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className="group inline-flex items-center gap-2 rounded-full border border-[#D4C6EC] bg-white/85 px-7 py-3.5 text-sm font-semibold text-[#353344] shadow-xs backdrop-blur-md transition-all duration-250 hover:bg-[#F8DDE5]/70 hover:border-[#E5BAC8] hover:-translate-y-0.5 cursor-pointer"
              >
                Let&apos;s Connect
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.44 }}
              className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4 border-t border-[#E6DDF5] pt-6"
            >
              <div>
                <p className="font-display text-lg font-bold text-[#353344]">5 Hands-On</p>
                <p className="text-xs text-[#5A576B]">Practical Training Labs</p>
              </div>
              <div className="h-8 w-px bg-[#E6DDF5] hidden sm:block" />
              <div>
                <p className="font-display text-lg font-bold text-[#353344]">6 Modules</p>
                <p className="text-xs text-[#5A576B]">GenAI Marketing Program</p>
              </div>
              <div className="h-8 w-px bg-[#E6DDF5] hidden sm:block" />
              <div>
                <p className="font-display text-lg font-bold text-[#353344]">15+ Tools</p>
                <p className="text-xs text-[#5A576B]">SEO, Ads, CRM &amp; AI Stack</p>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-6 flex flex-col items-center justify-center"
          >
            <div className="relative z-10 hidden sm:flex w-full max-w-[540px] items-center justify-between gap-3 mb-3.5 px-1">
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
                className="flex items-center gap-2 rounded-2xl border border-white bg-white/85 px-3.5 py-2 shadow-pastel backdrop-blur-md"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#DDF1E5] text-[#3A6B52]">
                  <Search className="h-3.5 w-3.5" />
                </span>
                <div className="leading-tight">
                  <p className="text-[11px] font-semibold text-[#353344]">SEO &amp; E-E-A-T</p>
                  <p className="text-[10px] text-[#5A576B]">Organic Growth</p>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 4, 0] }}
                transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
                className="flex items-center gap-2 rounded-2xl border border-white bg-white/85 px-3.5 py-2 shadow-pastel backdrop-blur-md"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#F8DDE5] text-[#8A4B62]">
                  <Share2 className="h-3.5 w-3.5" />
                </span>
                <div className="leading-tight">
                  <p className="text-[11px] font-semibold text-[#353344]">Social Strategy</p>
                  <p className="text-[10px] text-[#5A576B]">Content Sprint</p>
                </div>
              </motion.div>
            </div>

            <div className="relative w-full max-w-[540px] rounded-[2rem] border border-white bg-white/82 p-4 sm:p-6 shadow-[0_30px_70px_-28px_rgba(93,69,112,0.28)] backdrop-blur-xl">
              <div className="flex items-center justify-between gap-2 border-b border-[#E6DDF5]/80 pb-3.5">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#F2B8C6]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#F6DE98]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#B4DEC6]" />
                  <span className="ml-1.5 text-xs font-semibold text-[#353344] truncate">
                    Growth Strategy Canvas
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#E6DDF5]/80 px-2.5 py-1 text-[10px] font-semibold text-[#5D4570] shrink-0">
                  <Sparkles className="h-3 w-3" />
                  Conceptual Preview
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {[
                  { label: 'SEO Map', value: '100 KW', icon: Search, tile: 'bg-[#DDF1E5]/75', ic: 'text-[#3A6B52]' },
                  { label: 'Pipeline', value: '10+ Assets', icon: Layers, tile: 'bg-[#F8DDE5]/75', ic: 'text-[#8A4B62]' },
                  { label: 'Tracking', value: 'GA4 + GTM', icon: BarChart3, tile: 'bg-[#DCEBFA]/75', ic: 'text-[#3C5F86]' },
                  { label: 'Automation', value: 'Zapier CRM', icon: TrendingUp, tile: 'bg-[#FFF1CC]/80', ic: 'text-[#7D6122]' },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className={`rounded-2xl ${item.tile} p-3 transition-transform duration-200 hover:-translate-y-0.5`}
                    >
                      <Icon className={`h-4 w-4 ${item.ic}`} />
                      <p className="mt-2 font-accent text-xs font-bold text-[#353344]">
                        {item.value}
                      </p>
                      <p className="text-[10px] font-medium text-[#5A576B]">{item.label}</p>
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 grid grid-cols-3 gap-1 rounded-2xl bg-[#F4EFFB] p-1">
                {DASHBOARD_TABS.map((tab) => {
                  const Icon = tab.icon;
                  const active = tab.id === activeTab;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`relative inline-flex items-center justify-center gap-1 sm:gap-1.5 rounded-xl px-1.5 sm:px-2.5 py-2 text-[10px] sm:text-[11px] font-semibold transition-colors cursor-pointer min-w-0 ${
                        active ? 'text-[#353344]' : 'text-[#5A576B] hover:text-[#353344]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="hero-pastel-tab"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-0 rounded-xl bg-white shadow-xs"
                        />
                      )}
                      <Icon className={`relative z-10 h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0 ${active ? 'text-[#6B4C7A]' : ''}`} />
                      <span className="relative z-10 truncate">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 rounded-2xl border border-[#E6DDF5]/80 bg-[#FFFDF8] p-4 sm:p-5 min-h-[208px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentTab.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22 }}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-display text-base font-bold text-[#353344]">
                          {currentTab.headline}
                        </p>
                        <p className="text-[11px] text-[#5A576B] mt-0.5">{currentTab.subtitle}</p>
                      </div>
                      <CheckCircle2 className="h-4 w-4 text-[#6B4C7A] shrink-0 mt-1" />
                    </div>

                    <div className="mt-4 space-y-3">
                      {currentTab.rows.map((row) => (
                        <div key={row.label}>
                          <div className="flex items-center justify-between text-[11px] mb-1 gap-2">
                            <span className="font-semibold text-[#353344]">{row.label}</span>
                            <span className="text-[#5A576B] text-[10px] truncate">{row.note}</span>
                          </div>
                          <div className="h-2.5 w-full rounded-full bg-[#F3EEF8] overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: row.pct }}
                              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                              className={`h-full rounded-full bg-gradient-to-r ${row.grad}`}
                            />
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {currentTab.tags.map((tag) => (
                        <span
                          key={tag.label}
                          className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${tag.bg}`}
                        >
                          {tag.label}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl bg-gradient-to-r from-[#E6DDF5] via-[#F8DDE5] to-[#DCEBFA] px-4 py-3 text-[#353344]">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white/80 text-[#6B4C7A] shadow-xs">
                    <Sparkles className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold">Full-Funnel Mindset</p>
                    <p className="text-[10px] text-[#5A576B] truncate">
                      Research → Content → SEO → Ads → Analytics
                    </p>
                  </div>
                </div>
                <div className="flex items-end gap-1 h-7 shrink-0" aria-hidden="true">
                  {[
                    { h: 36, c: 'bg-[#C8B8EA]' },
                    { h: 54, c: 'bg-[#EAB9CA]' },
                    { h: 46, c: 'bg-[#A9CCE8]' },
                    { h: 74, c: 'bg-[#F5DA95]' },
                    { h: 66, c: 'bg-[#A9D5BC]' },
                    { h: 92, c: 'bg-[#6B4C7A]/70' },
                  ].map((bar, i) => (
                    <span
                      key={i}
                      style={{ height: `${bar.h}%` }}
                      className={`w-1.5 rounded-full ${bar.c}`}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="relative z-10 hidden sm:flex w-full max-w-[540px] items-center justify-between gap-3 mt-3.5 px-1">
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 5.0, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                className="flex items-center gap-2 rounded-2xl border border-white bg-white/85 px-3.5 py-2 shadow-pastel backdrop-blur-md"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#E6DDF5] text-[#5D4570]">
                  <BarChart3 className="h-3.5 w-3.5" />
                </span>
                <div className="leading-tight">
                  <p className="text-[11px] font-semibold text-[#353344]">GA4 &amp; Looker</p>
                  <p className="text-[10px] text-[#5A576B]">Analytics Tracking</p>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 4, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
                className="flex items-center gap-2 rounded-2xl border border-white bg-white/85 px-3.5 py-2 shadow-pastel backdrop-blur-md"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#DCEBFA] text-[#3C5F86]">
                  <Target className="h-3.5 w-3.5" />
                </span>
                <div className="leading-tight">
                  <p className="text-[11px] font-semibold text-[#353344]">Paid Campaigns</p>
                  <p className="text-[10px] text-[#5A576B]">Meta &amp; Google Ads</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
