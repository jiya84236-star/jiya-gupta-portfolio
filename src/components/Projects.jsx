import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, FolderKanban, Info } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import ProjectVisual from './ProjectVisual';
import ProjectModal from './ProjectModal';

const CARD_ACCENTS = [
  'bg-[#FFFDF8] border-[#EFCBD6] hover:border-[#E2B2C2]',
  'bg-[#FFFDF8] border-[#D5C6EC] hover:border-[#BEAAE0]',
  'bg-[#FFFDF8] border-[#C4DCF3] hover:border-[#A7CBEF]',
  'bg-[#FFFDF8] border-[#EFE0AE] hover:border-[#E2CC87]',
  'bg-[#FFFDF8] border-[#C5E2D1] hover:border-[#A6D3B9]',
];

const LABEL_COLORS = [
  'text-[#8A4B62]',
  'text-[#5D4570]',
  'text-[#3C5F86]',
  'text-[#7D6122]',
  'text-[#3A6B52]',
];

export default function Projects() {
  const [activeProject, setActiveProject] = useState(null);

  return (
    <section
      id="projects"
      className="relative py-20 sm:py-28 bg-[#FFFDF8] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/4 h-72 w-72 rounded-full bg-[#F8DDE5]/45 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 right-1/4 h-72 w-72 rounded-full bg-[#DDF1E5]/55 blur-3xl"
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
            <div className="inline-flex items-center gap-2 rounded-full bg-[#F8DDE5]/85 border border-[#EFC9D5] px-3.5 py-1 text-xs font-semibold text-[#8A4B62]">
              <FolderKanban className="h-3.5 w-3.5" />
              Practical Portfolio
            </div>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#353344]">
              Featured <span className="italic font-semibold text-[#8A4B62]">Projects</span>
            </h2>
            <p className="mt-3 text-[15px] sm:text-base text-[#5A576B] leading-relaxed">
              Five hands-on training projects and practical labs demonstrating end-to-end execution across content, automation, analytics, paid media, and technical SEO.
            </p>
          </div>

          <div className="inline-flex items-start gap-2.5 rounded-2xl border border-[#E6DDF5] bg-[#E6DDF5]/40 px-4 py-3 text-xs text-[#4E4A5F] max-w-sm">
            <Info className="h-4 w-4 text-[#5D4570] shrink-0 mt-0.5" />
            <span>
              All projects below are <strong className="text-[#353344]">practical training labs</strong> — presented transparently, not as paid client work.
            </span>
          </div>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-6 gap-7">
          {PROJECTS.map((project, idx) => {
            const spanClass = idx < 2 ? 'lg:col-span-3' : 'lg:col-span-2';
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.16 }}
                transition={{ duration: 0.5, delay: idx * 0.07 }}
                whileHover={{ y: -7 }}
                className={`${spanClass} group flex flex-col rounded-[2rem] border p-4 sm:p-5 shadow-pastel shadow-pastel-hover transition-all duration-300 ${CARD_ACCENTS[idx % CARD_ACCENTS.length]}`}
              >
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className="block w-full text-left cursor-pointer focus-visible:outline-none rounded-[1.5rem] overflow-hidden transition-transform duration-300 group-hover:scale-[1.012]"
                  aria-label={`View details for ${project.title}`}
                >
                  <ProjectVisual type={project.visualType} compact={idx >= 2} />
                </button>

                <div className="flex flex-1 flex-col px-2 pt-5 pb-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className={`font-accent text-[11px] font-bold tracking-wide ${LABEL_COLORS[idx % LABEL_COLORS.length]}`}>
                      {project.number} · {project.category}
                    </span>
                    <span className="rounded-full border border-[#E6DDF5] bg-[#FAF6FC] px-2.5 py-0.5 text-[10px] font-semibold text-[#5D4570]">
                      Training Lab
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-xl sm:text-[1.35rem] font-bold text-[#353344] leading-snug group-hover:text-[#6B4C7A] transition-colors">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#5A576B] flex-1">
                    {project.shortDescription}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.showcase.map((item) => (
                      <span
                        key={item}
                        className="rounded-full bg-[#FAF6FC] border border-[#E6DDF5] px-2.5 py-1 text-[11px] font-medium text-[#4E4A5F]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#E6DDF5]/80 flex items-center justify-between gap-3">
                    <span className="text-[11px] font-medium text-[#5A576B] truncate">
                      {project.tools.slice(0, 3).join(' · ')}
                      {project.tools.length > 3 ? ` +${project.tools.length - 3}` : ''}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#353344] px-4 py-2 text-xs font-semibold text-[#FFFDF8] transition-all duration-200 hover:bg-[#6B4C7A] cursor-pointer shrink-0"
                    >
                      View Project
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  );
}
