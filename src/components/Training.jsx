import { motion } from 'framer-motion';
import { Award, Building2, Calendar, CheckCircle2, GraduationCap } from 'lucide-react';
import { PROFILE, TRAINING_MODULES } from '../data/portfolioData';

const MODULE_PASTELS = [
  { badge: 'bg-[#E6DDF5] text-[#5D4570] border-[#D5C6EC]', check: 'text-[#6B4C7A]' },
  { badge: 'bg-[#F8DDE5] text-[#8A4B62] border-[#EFC9D5]', check: 'text-[#8A4B62]' },
  { badge: 'bg-[#DDF1E5] text-[#3A6B52] border-[#C4E2D0]', check: 'text-[#3A6B52]' },
  { badge: 'bg-[#DCEBFA] text-[#3C5F86] border-[#C3DAF2]', check: 'text-[#3C5F86]' },
  { badge: 'bg-[#FFF1CC] text-[#7D6122] border-[#EFE0AE]', check: 'text-[#7D6122]' },
  { badge: 'bg-[#E6DDF5] text-[#5D4570] border-[#D5C6EC]', check: 'text-[#6B4C7A]' },
];

export default function Training() {
  return (
    <section
      id="training"
      className="relative py-20 sm:py-28 bg-[#FFFDF8] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 left-0 h-72 w-72 rounded-full bg-[#E6DDF5]/55 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 right-0 h-72 w-72 rounded-full bg-[#FFF1CC]/55 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-[#FFF1CC]/85 border border-[#EFE0AE] px-3.5 py-1 text-xs font-semibold text-[#7D6122]">
            <Award className="h-3.5 w-3.5" />
            Certification &amp; Training
          </div>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#353344]">
            Learning &amp;{' '}
            <span className="italic font-semibold text-[#6B4C7A]">Professional Development</span>
          </h2>
          <p className="mt-3 text-[15px] sm:text-base text-[#5A576B] leading-relaxed">
            Structured hands-on training covering modern digital marketing channels, analytics implementation, and generative AI workflows.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#E6DDF5] via-[#F2E4F1] to-[#F8DDE5] border border-white p-7 sm:p-9 text-[#353344] shadow-pastel"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full bg-white/50 blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 -left-16 h-44 w-44 rounded-full bg-[#DCEBFA]/60 blur-2xl"
            />

            <div className="relative">
              <div className="inline-flex h-13 w-13 items-center justify-center rounded-2xl bg-white/90 text-[#6B4C7A] shadow-xs">
                <GraduationCap className="h-6 w-6" />
              </div>

              <span className="mt-6 inline-block rounded-full bg-white/80 border border-white px-3 py-1 text-[11px] font-semibold text-[#5D4570]">
                Active Training Program
              </span>

              <h3 className="mt-4 font-display text-2xl sm:text-[1.8rem] font-bold leading-tight text-[#353344]">
                {PROFILE.programShort}
              </h3>

              <div className="mt-5 space-y-3 border-t border-white/80 pt-5 text-sm text-[#433F52]">
                <div className="flex items-start gap-2.5">
                  <Building2 className="h-4 w-4 text-[#6B4C7A] shrink-0 mt-0.5" />
                  <span className="font-medium">{PROFILE.institute}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Calendar className="h-4 w-4 text-[#8A4B62] shrink-0" />
                  <span>
                    {PROFILE.programYear} &nbsp;|&nbsp; {PROFILE.programDuration}
                  </span>
                </div>
              </div>

              <div className="mt-7 rounded-2xl bg-white/75 border border-white p-4 backdrop-blur-sm">
                <p className="text-[11px] font-bold text-[#6B4C7A] uppercase tracking-wider">
                  Program Coverage
                </p>
                <p className="mt-1.5 text-sm text-[#4E4A5F] leading-relaxed">
                  Six progressive modules combining strategy fundamentals, creative production, SEO audits, paid campaigns, automation, and capstone reporting.
                </p>
              </div>
            </div>
          </motion.div>

          <div className="lg:col-span-7 relative">
            <div
              aria-hidden="true"
              className="hidden sm:block absolute left-6 top-6 bottom-6 w-[2px] bg-gradient-to-b from-[#E6DDF5] via-[#F8DDE5] to-[#DDF1E5] rounded-full"
            />
            <ol className="space-y-4">
              {TRAINING_MODULES.map((mod, idx) => {
                const p = MODULE_PASTELS[idx % MODULE_PASTELS.length];
                return (
                  <motion.li
                    key={mod.number}
                    initial={{ opacity: 0, x: 18 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.06 }}
                    whileHover={{ x: 4 }}
                    className="group relative flex items-start gap-4 sm:gap-5 rounded-[1.6rem] border border-[#E6DDF5]/90 bg-white/88 p-5 shadow-pastel transition-all duration-250 hover:border-[#D4C6EC]"
                  >
                    <div
                      className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border font-display text-base font-bold shadow-xs ${p.badge}`}
                    >
                      {mod.number}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="font-display text-lg font-bold text-[#353344]">
                          {mod.title}
                        </h4>
                        <CheckCircle2 className={`h-4 w-4 shrink-0 hidden sm:block ${p.check}`} />
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#5A576B]">
                        {mod.description}
                      </p>
                    </div>
                  </motion.li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
