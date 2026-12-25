import { ArrowUp, Linkedin, Mail } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolioData';

export default function Footer() {
  const scrollTo = (id) => {
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="bg-[#FFFDF8] text-[#353344] border-t border-[#E6DDF5]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-12 sm:py-14">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#E6DDF5] via-[#F8DDE5] to-[#DCEBFA] font-display text-sm font-bold text-[#353344] border border-white shadow-xs">
              {PROFILE.initials}
            </span>
            <div>
              <p className="font-display text-base font-bold text-[#353344]">{PROFILE.name}</p>
              <p className="text-xs text-[#5A576B]">
                {PROFILE.title} &middot; {PROFILE.location}
              </p>
            </div>
          </div>

          <nav className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-[#5A576B]">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => scrollTo(link.id)}
                className="hover:text-[#353344] transition-colors cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email Jiya Gupta"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F8DDE5]/80 text-[#8A4B62] hover:bg-[#353344] hover:text-white transition-colors"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Jiya Gupta LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E6DDF5]/85 text-[#5D4570] hover:bg-[#353344] hover:text-white transition-colors"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Back to top"
              className="ml-1 inline-flex items-center gap-1.5 rounded-full bg-[#DCEBFA]/85 border border-[#C4DCF3] px-3.5 py-2 text-xs font-semibold text-[#3C5F86] hover:bg-[#353344] hover:border-[#353344] hover:text-white transition-colors cursor-pointer"
            >
              Top
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#E6DDF5]/80 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-[#5A576B]">
          <p>&copy; {new Date().getFullYear()} {PROFILE.name}. Crafted with clarity &amp; elegance.</p>
          <p>Portfolio showcasing practical training labs &amp; digital marketing skills.</p>
        </div>
      </div>
    </footer>
  );
}
