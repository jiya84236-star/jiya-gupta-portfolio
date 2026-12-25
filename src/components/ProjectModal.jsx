import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Image as ImageIcon, Layers, Wrench, X, Info } from 'lucide-react';
import ProjectVisual from './ProjectVisual';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#353344]/45 backdrop-blur-sm p-4 sm:p-6 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 26, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-[2rem] bg-[#FFFDF8] border border-[#E6DDF5] shadow-[0_36px_90px_-24px_rgba(53,51,68,0.4)]"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[#E6DDF5]/80 bg-[#FFFDF8]/95 px-6 py-4 backdrop-blur-md">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-accent text-xs font-bold text-[#5D4570] bg-[#E6DDF5] px-3 py-1 rounded-full">
                  Project {project.number}
                </span>
                <span className="text-xs font-semibold text-[#8A4B62] bg-[#F8DDE5]/80 px-3 py-1 rounded-full">
                  {project.type}
                </span>
                <span className="hidden sm:inline-flex text-xs font-medium text-[#5A576B]">
                  {project.category}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E6DDF5] bg-white text-[#353344] transition-colors hover:bg-[#353344] hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-7">
                  <h3
                    id="project-modal-title"
                    className="font-display text-2xl sm:text-3xl font-bold leading-tight text-[#353344]"
                  >
                    {project.title}
                  </h3>
                  <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#5A576B]">
                    {project.shortDescription}
                  </p>

                  <div className="mt-5 rounded-2xl bg-[#E6DDF5]/55 border border-[#D4C6EC] p-4 flex items-start gap-3">
                    <Info className="h-4 w-4 text-[#5D4570] shrink-0 mt-0.5" />
                    <p className="text-xs leading-relaxed text-[#353344]">
                      <strong className="font-semibold">Honest Context:</strong> This is a structured practical lab / hands-on training project completed during the Digital Marketing with Generative AI program — not paid client work.
                    </p>
                  </div>
                </div>
                <div className="lg:col-span-5">
                  <ProjectVisual type={project.visualType} compact />
                </div>
              </div>

              <div>
                <h4 className="flex items-center gap-2 font-display text-lg font-bold text-[#353344]">
                  <Layers className="h-4 w-4 text-[#6B4C7A]" />
                  Project Focus &amp; Objective
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5A576B]">
                  {project.objective}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                <div className="md:col-span-7 rounded-[1.6rem] border border-[#EFCBD6] bg-[#F8DDE5]/35 p-5">
                  <h4 className="font-display text-base font-bold text-[#353344]">
                    Key Deliverables
                  </h4>
                  <ul className="mt-3.5 space-y-2.5">
                    {project.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-[#433F52]">
                        <CheckCircle2 className="h-4 w-4 text-[#8A4B62] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="md:col-span-5 rounded-[1.6rem] border border-[#C6DEF4] bg-[#DCEBFA]/35 p-5 flex flex-col justify-between">
                  <div>
                    <h4 className="flex items-center gap-1.5 font-display text-base font-bold text-[#353344]">
                      <Wrench className="h-4 w-4 text-[#3C5F86]" />
                      Tools &amp; Platforms Used
                    </h4>
                    <div className="mt-3.5 flex flex-wrap gap-2">
                      {project.tools.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-full border border-white bg-white/90 px-3 py-1.5 text-xs font-semibold text-[#353344] shadow-xs"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-white/80">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#5A576B]">
                      Areas Showcased
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {project.showcase.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-white/80 px-2.5 py-0.5 text-[11px] font-medium text-[#3C5F86]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <h4 className="flex items-center gap-2 font-display text-lg font-bold text-[#353344]">
                    <ImageIcon className="h-4 w-4 text-[#6B4C7A]" />
                    Screenshots &amp; Proof-of-Work Gallery
                  </h4>
                  <span className="text-[11px] font-medium text-[#5A576B]">
                    Spaces ready for your exported lab screenshots
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {project.screenshotSlots.map((slot) => (
                    <div
                      key={slot.label}
                      className="rounded-2xl border border-dashed border-[#C8B8EA] bg-white/75 p-4 flex flex-col items-center text-center"
                    >
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E6DDF5]/70 text-[#5D4570]">
                        <ImageIcon className="h-5 w-5" />
                      </div>
                      <p className="mt-3 text-xs font-bold text-[#353344]">{slot.label}</p>
                      <p className="mt-1 text-[11px] leading-relaxed text-[#5A576B]">
                        {slot.caption}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
