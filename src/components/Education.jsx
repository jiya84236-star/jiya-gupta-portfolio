import { motion } from 'framer-motion';
import { BookOpen } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';

const EDU_PASTELS = [
  { card: 'bg-[#DCEBFA]/55 border-[#C4DCF3]', badge: 'bg-white text-[#3C5F86]', dot: 'bg-[#9DC0E2] ring-[#DCEBFA]' },
  { card: 'bg-[#DDF1E5]/60 border-[#C4E2D0]', badge: 'bg-white text-[#3A6B52]', dot: 'bg-[#9AD0B0] ring-[#DDF1E5]' },
];

export default function Education() {
  return (
    <section
      id="education"
      className="relative py-20 sm:py-24 bg-gradient-to-b from-[#FFFDF8] to-[#FBF5F8]"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-[#DDF1E5]/85 border border-[#C4E2D0] px-3.5 py-1 text-xs font-semibold text-[#3A6B52]">
            <BookOpen className="h-3.5 w-3.5" />
            Academic Background
          </div>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl font-bold text-[#353344]">
            Education
          </h2>
        </motion.div>

        <div className="relative mt-12">
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-1/2 top-2 bottom-2 w-[2px] -translate-x-1/2 bg-gradient-to-b from-[#DCEBFA] via-[#E6DDF5] to-[#DDF1E5] rounded-full"
          />

          <div className="space-y-6">
            {EDUCATION.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              const style = EDU_PASTELS[idx % EDU_PASTELS.length];
              return (
                <motion.div
                  key={item.credential}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.45, delay: idx * 0.1 }}
                  className="relative grid grid-cols-1 md:grid-cols-2 md:gap-12 items-center"
                >
                  <span
                    aria-hidden="true"
                    className={`hidden md:flex absolute left-1/2 -translate-x-1/2 h-4 w-4 rounded-full ring-4 shadow-xs z-10 ${style.dot}`}
                  />

                  <div
                    className={
                      isLeft ? 'md:col-start-1 md:text-right' : 'md:col-start-2 md:text-left'
                    }
                  >
                    <motion.div
                      whileHover={{ y: -4 }}
                      className={`rounded-[1.85rem] border ${style.card} p-6 sm:p-7 shadow-pastel transition-all duration-300`}
                    >
                      <span
                        className={`inline-flex items-center rounded-full px-3.5 py-1 font-accent text-xs font-bold shadow-xs ${style.badge}`}
                      >
                        {item.year}
                      </span>
                      <h3 className="mt-3 font-display text-xl sm:text-2xl font-bold text-[#353344]">
                        {item.credential}
                      </h3>
                      <p className="mt-1 text-sm text-[#5A576B]">{item.note}</p>
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
