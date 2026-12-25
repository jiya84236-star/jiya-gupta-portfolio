import {
  CheckCircle2,
  FileText,
  GitBranch,
  Instagram,
  Mail,
  MessageCircle,
  Search,
  Sparkles,
  Target,
  BarChart3,
} from 'lucide-react';

export default function ProjectVisual({ type, compact = false }) {
  const heightClass = compact ? 'min-h-[13.75rem]' : 'min-h-[14.5rem] sm:min-h-[15.25rem]';

  if (type === 'instagram') {
    return (
      <div
        className={`relative ${heightClass} w-full overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-[#F8DDE5] via-[#F4E6F2] to-[#E6DDF5] p-4 sm:p-5 text-[#353344] flex flex-col justify-between gap-3.5 border border-white/80`}
      >
        <div
          aria-hidden="true"
          className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/50 blur-2xl"
        />
        <div className="relative flex items-center justify-between gap-2 text-[11px] font-semibold text-[#8A4B62]">
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
            <Instagram className="h-3.5 w-3.5 shrink-0" />
            7-Day Growth Sprint
          </span>
          <span className="rounded-full bg-white/80 px-2.5 py-0.5 text-[10px] text-[#353344] whitespace-nowrap shadow-xs">
            10+ Assets
          </span>
        </div>

        <div className="relative grid grid-cols-7 gap-1.5">
          {['D1', 'D2', 'D3', 'D4', 'D5', 'D6', 'D7'].map((d, i) => (
            <div
              key={d}
              className={`rounded-xl py-2 text-center text-[10px] font-bold border ${
                i < 5
                  ? 'bg-white/78 border-white text-[#353344]'
                  : 'bg-[#EAB9CA]/55 border-white text-[#6D3B4F]'
              }`}
            >
              {d}
              <div className="mx-auto mt-1 h-1 w-3 rounded-full bg-[#C98DA2]" />
            </div>
          ))}
        </div>

        <div className="relative flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-white/78 border border-white px-3 py-2.5 backdrop-blur-sm shadow-xs">
          <div className="flex items-center gap-1.5 whitespace-nowrap">
            <FileText className="h-3.5 w-3.5 text-[#8A4B62] shrink-0" />
            <span className="text-[11px] font-semibold text-[#353344]">E-E-A-T Article</span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[#8A4B62] text-xs">→</span>
            <span className="rounded-full bg-[#F8DDE5] px-2 py-0.5 text-[10px] font-medium text-[#6D3B4F] whitespace-nowrap">
              Carousels
            </span>
            <span className="rounded-full bg-[#E6DDF5] px-2 py-0.5 text-[10px] font-medium text-[#5D4570] whitespace-nowrap">
              Posts
            </span>
            {!compact && (
              <span className="rounded-full bg-[#FFF1CC] px-2 py-0.5 text-[10px] font-medium text-[#7D6122] whitespace-nowrap">
                Newsletter
              </span>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (type === 'automation') {
    return (
      <div
        className={`relative ${heightClass} w-full overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-[#E6DDF5] via-[#ECE9F9] to-[#DCEBFA] p-4 sm:p-5 text-[#353344] flex flex-col justify-between gap-3.5 border border-white/80`}
      >
        <div
          aria-hidden="true"
          className="absolute -left-8 -bottom-8 h-32 w-32 rounded-full bg-white/50 blur-2xl"
        />
        <div className="relative flex items-center justify-between gap-2 text-[11px] font-semibold text-[#5D4570]">
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
            <GitBranch className="h-3.5 w-3.5 shrink-0" />
            Zapier &amp; CRM Flow
          </span>
          <span className="rounded-full bg-white/80 px-2.5 py-0.5 text-[10px] text-[#353344] whitespace-nowrap shadow-xs">
            Multi-Channel
          </span>
        </div>

        <div className="relative flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <div className="flex-1 rounded-2xl bg-white/82 border border-white px-3 py-2 flex items-center gap-2 shadow-xs">
              <FileText className="h-3.5 w-3.5 text-[#7D6122] shrink-0" />
              <span className="text-[11px] font-semibold truncate">Opt-In + PDF</span>
            </div>
            <span className="text-[#5D4570] text-xs font-bold">→</span>
            <div className="flex-1 rounded-2xl bg-white/82 border border-white px-3 py-2 flex items-center gap-2 shadow-xs">
              <Mail className="h-3.5 w-3.5 text-[#3C5F86] shrink-0" />
              <span className="text-[11px] font-semibold truncate">Email Sequence</span>
            </div>
          </div>

          <div className="flex items-center justify-center">
            <span className="h-3 w-0.5 rounded-full bg-[#B9A4DA]" />
          </div>

          <div className="flex items-center justify-between gap-2">
            <div className="flex-1 rounded-2xl bg-white/82 border border-white px-3 py-2 flex items-center gap-2 shadow-xs">
              <MessageCircle className="h-3.5 w-3.5 text-[#3A6B52] shrink-0" />
              <span className="text-[11px] font-semibold truncate">WhatsApp Nurture</span>
            </div>
            <span className="text-[#5D4570] text-xs font-bold">→</span>
            <div className="flex-1 rounded-2xl bg-[#D8CAEE]/75 border border-white px-3 py-2 flex items-center gap-2 shadow-xs">
              <Sparkles className="h-3.5 w-3.5 text-[#5D4570] shrink-0" />
              <span className="text-[11px] font-semibold truncate">Lead Scoring</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'analytics') {
    return (
      <div
        className={`relative ${heightClass} w-full overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-[#DCEBFA] via-[#E8EFFB] to-[#E6DDF5] p-4 sm:p-5 text-[#353344] flex flex-col justify-between gap-3.5 border border-white/80`}
      >
        <div
          aria-hidden="true"
          className="absolute right-0 bottom-0 h-36 w-36 rounded-full bg-white/50 blur-2xl"
        />
        <div className="relative flex items-center justify-between gap-2 text-[11px] font-semibold text-[#3C5F86]">
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
            <BarChart3 className="h-3.5 w-3.5 shrink-0" />
            GA4 + Looker Studio
          </span>
          <span className="rounded-full bg-white/80 px-2.5 py-0.5 text-[10px] text-[#353344] whitespace-nowrap shadow-xs">
            GTM Tracked
          </span>
        </div>

        <div className="relative rounded-2xl bg-white/82 border border-white p-3.5 backdrop-blur-sm shadow-xs">
          <div className="flex items-end justify-between gap-2 h-16 px-1">
            {[
              { h: 38, c: 'from-[#A9CCE8] to-[#DCEBFA]' },
              { h: 52, c: 'from-[#C8B8EA] to-[#E6DDF5]' },
              { h: 44, c: 'from-[#A9D5BC] to-[#DDF1E5]' },
              { h: 68, c: 'from-[#EAB9CA] to-[#F8DDE5]' },
              { h: 58, c: 'from-[#A9CCE8] to-[#DCEBFA]' },
              { h: 84, c: 'from-[#C8B8EA] to-[#E6DDF5]' },
              { h: 74, c: 'from-[#F5DA95] to-[#FFF1CC]' },
              { h: 92, c: 'from-[#8BAFD4] to-[#DCEBFA]' },
            ].map((bar, i) => (
              <div
                key={i}
                style={{ height: `${bar.h}%` }}
                className={`flex-1 rounded-t-lg bg-gradient-to-t ${bar.c}`}
              />
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5 border-t border-[#E6DDF5]/70 pt-2.5">
            {['Event Tracking', 'Personas', 'Channel Mix', 'Budget Plan'].map((chip) => (
              <span
                key={chip}
                className="rounded-full bg-[#DCEBFA]/70 px-2 py-0.5 text-[10px] font-medium text-[#3C5F86] whitespace-nowrap"
              >
                {chip}
              </span>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (type === 'meta') {
    return (
      <div
        className={`relative ${heightClass} w-full overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-[#FFF1CC] via-[#FCEBD9] to-[#F8DDE5] p-4 sm:p-5 text-[#353344] flex flex-col justify-between gap-3.5 border border-white/80`}
      >
        <div
          aria-hidden="true"
          className="absolute -top-6 -right-6 h-32 w-32 rounded-full bg-white/50 blur-2xl"
        />
        <div className="relative flex items-center justify-between gap-2 text-[11px] font-semibold text-[#7D6122]">
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
            <Target className="h-3.5 w-3.5 shrink-0" />
            Full-Funnel Meta Ads
          </span>
          <span className="rounded-full bg-white/80 px-2.5 py-0.5 text-[10px] text-[#353344] whitespace-nowrap shadow-xs">
            Preview Verified
          </span>
        </div>

        <div className="relative flex flex-col items-center gap-2">
          <div className="w-full rounded-2xl bg-white/82 border border-white px-3 py-2 flex items-center justify-between gap-2 text-[10.5px] shadow-xs">
            <span className="font-semibold truncate">TOFU · Awareness &amp; Targeting</span>
            <span className="text-[#7D6122] text-[9.5px] font-semibold shrink-0 whitespace-nowrap">
              CPM / CTR
            </span>
          </div>
          <div className="w-[90%] rounded-2xl bg-white/82 border border-white px-3 py-2 flex items-center justify-between gap-2 text-[10.5px] shadow-xs">
            <span className="font-semibold truncate">MOFU · Ad Creatives</span>
            <span className="text-[#8A4B62] text-[9.5px] font-semibold shrink-0 whitespace-nowrap">
              CPC / CTR
            </span>
          </div>
          <div className="w-[80%] rounded-2xl bg-[#F8DDE5]/85 border border-white px-3 py-2 flex items-center justify-between gap-2 text-[10.5px] shadow-xs">
            <span className="font-semibold truncate">BOFU · Pixel &amp; Tag</span>
            <span className="text-[#6D3B4F] text-[9.5px] font-semibold shrink-0 whitespace-nowrap">
              CPA / ROAS
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative ${heightClass} w-full overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-[#DDF1E5] via-[#E6F4F0] to-[#DCEBFA] p-4 sm:p-5 text-[#353344] flex flex-col justify-between gap-3.5 border border-white/80`}
    >
      <div
        aria-hidden="true"
        className="absolute -bottom-8 -right-8 h-32 w-32 rounded-full bg-white/50 blur-2xl"
      />
      <div className="relative flex items-center justify-between gap-2 text-[11px] font-semibold text-[#3A6B52]">
        <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
          <Search className="h-3.5 w-3.5 shrink-0" />
          Technical SEO Audit
        </span>
        <span className="rounded-full bg-white/80 px-2.5 py-0.5 text-[10px] text-[#353344] whitespace-nowrap shadow-xs">
          100 Keywords
        </span>
      </div>

      <div className="relative grid grid-cols-2 gap-2">
        {[
          'Crawlability Check',
          'Core Web Vitals',
          'XML Sitemaps',
          'robots.txt & Mobile',
        ].map((item) => (
          <div
            key={item}
            className="flex items-center gap-1.5 rounded-xl bg-white/82 border border-white px-2.5 py-2 text-[10.5px] font-medium shadow-xs"
          >
            <CheckCircle2 className="h-3.5 w-3.5 text-[#3A6B52] shrink-0" />
            <span className="truncate">{item}</span>
          </div>
        ))}
      </div>

      <div className="relative flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-white/75 border border-white px-3 py-2 text-[10px] shadow-xs">
        <span className="font-semibold text-[#3A6B52]">Intent Map:</span>
        <div className="flex items-center gap-1.5">
          <span className="rounded-full bg-[#DDF1E5] px-2 py-0.5 font-medium text-[#3A6B52]">Info</span>
          <span className="rounded-full bg-[#DCEBFA] px-2 py-0.5 font-medium text-[#3C5F86]">Commercial</span>
          <span className="rounded-full bg-[#FFF1CC] px-2 py-0.5 font-medium text-[#7D6122]">Local</span>
        </div>
      </div>
    </div>
  );
}
