import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolioData';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      if (window.scrollY < 200) {
        setActiveId('home');
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = [...NAV_LINKS.map((l) => l.id), 'education'];
    const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 200) {
          setActiveId('home');
          return;
        }
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          const hit = visible[0].target.id;
          setActiveId(hit === 'education' ? 'training' : hit);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.25, 0.5] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    setActiveId(id);
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
      <div
        className={`pointer-events-auto mx-auto flex max-w-6xl items-center justify-between rounded-full border px-3.5 sm:px-5 h-15 sm:h-16 transition-all duration-300 ${
          scrolled || mobileOpen
            ? 'bg-white/94 backdrop-blur-xl border-[#E6DDF5] shadow-[0_14px_38px_-18px_rgba(93,69,112,0.28)]'
            : 'bg-white/75 backdrop-blur-lg border-white/80 shadow-[0_10px_30px_-18px_rgba(93,69,112,0.18)]'
        }`}
      >
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="group flex items-center gap-2.5 pl-1"
          aria-label="Jiya Gupta - Home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#E6DDF5] via-[#F8DDE5] to-[#DCEBFA] text-[#353344] font-display font-bold text-sm border border-white shadow-sm transition-transform duration-300 group-hover:scale-105">
            {PROFILE.initials}
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-display font-bold text-[15px] text-[#353344]">
              {PROFILE.name}
            </span>
            <span className="text-[10.5px] font-medium text-[#6B4C7A] mt-0.5 hidden sm:block">
              Digital Marketing
            </span>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-0.5">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNavClick(link.id)}
                className={`relative rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-200 cursor-pointer ${
                  isActive ? 'text-[#FFFDF8]' : 'text-[#5A576B] hover:text-[#353344]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-nav-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#353344] -z-0"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => handleNavClick('contact')}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#E6DDF5] to-[#F8DDE5] border border-[#DFD2EE] px-4 py-2 text-[12.5px] font-semibold text-[#353344] shadow-xs transition-all duration-200 hover:from-[#353344] hover:to-[#5D4570] hover:text-[#FFFDF8] hover:border-transparent cursor-pointer"
          >
            Let&apos;s Connect
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-full border border-[#E6DDF5] bg-white text-[#353344] shadow-xs transition-colors hover:bg-[#F8DDE5]/50 cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="pointer-events-auto lg:hidden mx-auto mt-2.5 max-w-6xl rounded-3xl border border-[#E6DDF5] bg-white/97 p-4 shadow-[0_24px_56px_-18px_rgba(93,69,112,0.3)] backdrop-blur-xl"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => handleNavClick(link.id)}
                    className={`flex items-center justify-between rounded-2xl px-4 py-3 text-left text-sm font-medium transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#353344] text-[#FFFDF8]'
                        : 'text-[#353344] hover:bg-[#E6DDF5]/45'
                    }`}
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-4 w-4 opacity-55" />
                  </button>
                );
              })}
            </div>
            <div className="mt-3 pt-3 border-t border-[#E6DDF5]/70">
              <button
                type="button"
                onClick={() => handleNavClick('contact')}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#353344] to-[#6B4C7A] px-5 py-3 text-sm font-semibold text-[#FFFDF8] shadow-sm cursor-pointer"
              >
                Let&apos;s Connect
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
