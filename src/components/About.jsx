import { motion } from 'framer-motion';
import { BarChart3, Megaphone, Search, Target, Sparkles, Compass, MapPin } from 'lucide-react';
import { ABOUT_HIGHLIGHTS, ABOUT_PARAGRAPHS, PROFILE } from '../data/portfolioData';

const ICON_MAP = {
  megaphone: Megaphone,
  search: Search,
  target: Target,
  chart: BarChart3,
};

const CARD_PASTELS = [
  { bg: 'bg-[#F8DDE5]/65', border: 'border-[#EFCBD6]', iconBg: 'bg-white text-[#8A4B62]', num: 'text-[#8A4B62]/60' },
  { bg: 'bg-[#DDF1E5]/70', border: 'border-[#C7E3D2]', iconBg: 'bg-white text-[#3A6B52]', num: 'text-[#3A6B52]/60' },
  { bg: 'bg-[#DCEBFA]/75', border: 'border-[#C4DCF3]', iconBg: 'bg-white text-[#3C5F86]', num: 'text-[#3C5F86]/60' },
  { bg: 'bg-[#FFF1CC]/75', border: 'border-[#EFE0AE]', iconBg: 'bg-white text-[#7D6122]', num: 'text-[#7D6122]/60' },
];

export default function About() {
  return (
    <section id="about" className="relative py-20 sm:py-28 bg-[#FFFDF8]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="lg:col-span-5 relative overflow-hidden rounded-[2rem] bg-[#E6DDF5] border border-[#DACCEB] p-7 sm:p-9 shadow-pastel"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-14 -right-14 h-44 w-44 rounded-full bg-[#F8DDE5]/70 blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 -left-12 h-40 w-40 rounded-full bg-[#DCEBFA]/60 blur-2xl"
            />

            <div className="relative">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/80 border border-white px-3.5 py-1 text-xs font-semibold text-[#5D4570]">
                <Compass className="h-3.5 w-3.5" />
                About Jiya Gupta
              </div>

              <h2 className="mt-5 font-display text-3xl sm:text-4xl font-bold leading-[1.12] text-[#353344]">
                A Little <span className="italic font-semibold text-[#6B4C7A]">About Me</span>
              </h2>

              <div className="mt-6 space-y-4 text-[14.5px] sm:text-[15px] leading-relaxed text-[#433F52]">
                {ABOUT_PARAGRAPHS.map((para, idx) => (
                  <p key={idx} className={idx === 0 ? 'font-medium text-[#353344]' : ''}>
                    {para}
                  </p>
                ))}
              </div>

              <div className="mt-8 rounded-2xl bg-white/75 border border-white p-4 flex items-center gap-3.5 backdrop-blur-sm">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#F8DDE5] to-[#DCEBFA] font-display text-base font-bold text-[#353344] border border-white">
                  {PROFILE.initials}
                </div>
                <div className="min-w-0">
                  <p className="font-display text-base font-bold text-[#353344] leading-tight">
                    {PROFILE.name}
                  </p>
                  <p className="mt-0.5 flex items-center gap-1 text-xs text-[#5A576B]">
                    <MapPin className="h-3 w-3 text-[#6B4C7A] shrink-0" />
                    <span className="truncate">{PROFILE.location}</span>
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {ABOUT_HIGHLIGHTS.map((item, idx) => {
                const Icon = ICON_MAP[item.icon] || Sparkles;
                const style = CARD_PASTELS[idx % CARD_PASTELS.length];
                return (
                  <motion.article
                    key={item.id}
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5, delay: idx * 0.08, ease: 'easeOut' }}
                    whileHover={{ y: -6 }}
                    className={`group rounded-[1.85rem] border ${style.border} ${style.bg} p-6 sm:p-7 shadow-pastel shadow-pastel-hover transition-all duration-300`}
                  >
                    <div className="flex items-center justify-between">
                      <div
                        className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${style.iconBg} shadow-xs transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className={`font-display italic text-lg font-semibold ${style.num}`}>
                        0{idx + 1}
                      </span>
                    </div>

                    <h3 className="mt-6 font-display text-xl font-bold text-[#353344] leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#4E4A5F]">
                      {item.description}
                    </p>
                  </motion.article>
                );
              })}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5 }}
              className="rounded-[1.6rem] border border-[#E6DDF5] bg-gradient-to-r from-[#FFFDF8] via-[#F8DDE5]/35 to-[#E6DDF5]/40 p-5 sm:px-7 flex flex-col sm:flex-row sm:items-center gap-4"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#353344] text-[#FFF1CC]">
                <Sparkles className="h-4.5 w-4.5" />
              </div>
              <div>
                <p className="font-display text-lg font-bold text-[#353344]">
                  Creativity <span className="italic text-[#8A4B62]">×</span> Technology{' '}
                  <span className="italic text-[#3C5F86]">×</span> Data
                </p>
                <p className="text-xs sm:text-sm text-[#5A576B] mt-0.5">
                  Approaching every marketing challenge across the full funnel — from audience insight to measurable follow-through.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
