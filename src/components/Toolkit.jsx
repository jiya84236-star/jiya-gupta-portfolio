import { motion } from 'framer-motion';
import { Wrench } from 'lucide-react';
import { TOOLKIT_TOOLS } from '../data/portfolioData';

const TILE_PASTELS = [
  { bg: 'bg-[#E6DDF5]/60', border: 'border-[#D8CAEE]' },
  { bg: 'bg-[#F8DDE5]/60', border: 'border-[#EFCBD6]' },
  { bg: 'bg-[#DCEBFA]/65', border: 'border-[#C6DEF4]' },
  { bg: 'bg-[#FFF1CC]/65', border: 'border-[#EFE0AE]' },
  { bg: 'bg-[#DDF1E5]/65', border: 'border-[#C6E2D1]' },
];

function ToolGlyph({ id, color }) {
  switch (id) {
    case 'ga4':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
          <rect x="4" y="13" width="4" height="7" rx="2" fill={color} opacity="0.65" />
          <rect x="10" y="9" width="4" height="11" rx="2" fill={color} opacity="0.85" />
          <rect x="16" y="4" width="4" height="16" rx="2" fill={color} />
        </svg>
      );
    case 'google-ads':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
          <path d="M4.5 18.5L10.8 5.8a2 2 0 013.6 1.8L8.1 20.3a2 2 0 01-3.6-1.8z" fill="#3B82F6" />
          <path d="M13.2 5.8l6.3 12.7a2 2 0 01-3.6 1.8L9.6 7.6" fill="#EAB308" opacity="0.88" />
          <circle cx="6.3" cy="19.1" r="2.1" fill="#10B981" />
        </svg>
      );
    case 'gtm':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
          <path d="M12 3l8.5 8.5a1 1 0 010 1.4L12 21.4a1 1 0 01-1.4 0L2.1 12.9a1 1 0 010-1.4L10.6 3a1 1 0 011.4 0z" fill={color} opacity="0.18" />
          <path d="M12 5.5l6.5 6.5L12 18.5 5.5 12 12 5.5z" stroke={color} strokeWidth="2" />
          <circle cx="12" cy="12" r="2" fill={color} />
        </svg>
      );
    case 'meta-ads':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
          <path
            d="M4.5 14.2c0-3.2 2-5.7 3.8-5.7 1.7 0 2.7 1.6 3.7 3.4 1-1.8 2-3.4 3.7-3.4 1.8 0 3.8 2.5 3.8 5.7 0 2-1.1 3.3-2.6 3.3-1.4 0-2.5-1.2-3.8-3.4l-1.1-1.9-1.1 1.9c-1.3 2.2-2.4 3.4-3.8 3.4-1.5 0-2.6-1.3-2.6-3.3z"
            stroke={color}
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'canva':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
          <circle cx="12" cy="12" r="9.5" fill={color} />
          <text
            x="12"
            y="15.5"
            textAnchor="middle"
            fill="#ffffff"
            fontFamily="Georgia, serif"
            fontStyle="italic"
            fontWeight="700"
            fontSize="11.5"
          >
            C
          </text>
        </svg>
      );
    case 'chatgpt':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
          <circle cx="12" cy="12" r="3.2" stroke={color} strokeWidth="1.9" />
          <path
            d="M12 3.5a4 4 0 013.4 6M19.4 7.7a4 4 0 01-3.5 6M19.4 16.3a4 4 0 01-6.8 0M12 20.5a4 4 0 01-3.4-6M4.6 16.3a4 4 0 013.5-6M4.6 7.7a4 4 0 016.8 0"
            stroke={color}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'claude':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
          <path
            d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4M8.5 3.6l7 16.8M20.4 8.5L3.6 15.5"
            stroke={color}
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'gemini':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
          <path
            d="M12 2.5c.7 5.2 4.3 8.8 9.5 9.5-5.2.7-8.8 4.3-9.5 9.5-.7-5.2-4.3-8.8-9.5-9.5 5.2-.7 8.8-4.3 9.5-9.5z"
            fill={color}
          />
        </svg>
      );
    case 'semrush':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
          <path d="M3 12c2.5-4.5 6.8-6.5 11.2-5.5 3 .7 5.3 2.7 6.8 5.5-2.5 3.8-6.8 5.5-11.2 4.8-2.6-.4-4.8-1.8-6.8-4.8z" fill={color} opacity="0.2" />
          <circle cx="13.5" cy="12" r="3.5" fill={color} />
          <path d="M3 10h6M4.5 13h5M6 16h3.5" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'ahrefs':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
          <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" fill={color} />
          <text
            x="12"
            y="16"
            textAnchor="middle"
            fill="#fff"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontWeight="800"
            fontSize="12"
          >
            a
          </text>
        </svg>
      );
    case 'looker':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
          <circle cx="8" cy="16" r="3.5" fill="#4285F4" />
          <circle cx="13" cy="11" r="2.8" fill="#60A5FA" />
          <circle cx="17" cy="6.5" r="2.2" fill="#818CF8" />
          <circle cx="16.5" cy="16.5" r="2.5" fill="#1D4ED8" />
        </svg>
      );
    case 'zapier':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
          <path
            d="M12 4v16M4 12h16M6.3 6.3l11.4 11.4M17.7 6.3L6.3 17.7"
            stroke={color}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="12" cy="12" r="2.6" fill="#FFFFFF" stroke={color} strokeWidth="1.8" />
        </svg>
      );
    case 'mailchimp':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
          <rect x="3" y="5.5" width="18" height="13" rx="3" stroke={color} strokeWidth="2" />
          <path d="M4.5 7.5L12 13l7.5-5.5" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'notion':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
          <rect x="4" y="4" width="16" height="16" rx="3" stroke={color} strokeWidth="2" />
          <path d="M8.5 16.5v-9l7 9v-9" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'perplexity':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
          <path
            d="M12 3v18M6 7l6 5 6-5M6 17l6-5 6 5M6 7v10M18 7v10"
            stroke={color}
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    default:
      return <span className="text-sm font-bold" style={{ color }}>{id[0].toUpperCase()}</span>;
  }
}

export default function Toolkit() {
  return (
    <section id="toolkit" className="relative py-20 sm:py-28 bg-gradient-to-b from-[#FFFDF8] via-[#F7F3FB]/55 to-[#FFFDF8]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-[#DCEBFA]/85 border border-[#C3DAF2] px-3.5 py-1 text-xs font-semibold text-[#3C5F86]">
            <Wrench className="h-3.5 w-3.5" />
            Stack &amp; Platforms
          </div>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#353344]">
            My Marketing <span className="italic font-semibold text-[#6B4C7A]">Toolkit</span>
          </h2>
          <p className="mt-3 text-[15px] sm:text-base text-[#5A576B] leading-relaxed">
            The analytics, advertising, SEO, automation, creative, and AI platforms I work with across my training projects.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {TOOLKIT_TOOLS.map((tool, idx) => {
            const tile = TILE_PASTELS[idx % TILE_PASTELS.length];
            return (
              <motion.div
                key={tool.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: (idx % 5) * 0.05 }}
                whileHover={{ y: -6 }}
                className={`group flex flex-col items-center justify-center rounded-[1.75rem] border ${tile.border} ${tile.bg} px-4 py-6 text-center shadow-pastel shadow-pastel-hover transition-all duration-300`}
              >
                <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-white/92 border border-white shadow-xs transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                  <ToolGlyph id={tool.id} color={tool.color} />
                </div>
                <p className="mt-3.5 font-accent text-sm font-bold text-[#353344] leading-snug">
                  {tool.name}
                </p>
                <span className="mt-1 text-[11px] font-medium text-[#5A576B]">{tool.category}</span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
