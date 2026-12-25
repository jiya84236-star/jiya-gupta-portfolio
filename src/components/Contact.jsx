import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  ExternalLink,
  Info,
  Linkedin,
  Mail,
  MapPin,
  Send,
  User,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);
  const [draftNotice, setDraftNotice] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (draftNotice) setDraftNotice(false);
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) next.subject = 'Please add a subject line.';
    if (!form.message.trim()) next.message = 'Please write a short message.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(form.subject.trim() || 'Portfolio Inquiry');
    const body = encodeURIComponent(
      `Hi Jiya,\n\n${form.message.trim()}\n\nBest regards,\n${form.name.trim()}\n${form.email.trim()}`
    );
    return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const handleOpenMailDraft = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setDraftNotice(true);
    window.location.href = buildMailtoHref();
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleCopyDraft = async () => {
    if (!validate()) return;
    const text = `To: ${PROFILE.email}\nSubject: ${form.subject.trim()}\nFrom: ${form.name.trim()} <${form.email.trim()}>\n\n${form.message.trim()}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedDraft(true);
      setTimeout(() => setCopiedDraft(false), 2400);
    } catch {
      setCopiedDraft(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative py-20 sm:py-28 bg-contact-pastel text-[#353344] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-white/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#FFF1CC]/45 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-white/80 border border-white px-3.5 py-1 text-xs font-semibold text-[#6B4C7A] shadow-xs">
              <Mail className="h-3.5 w-3.5" />
              Get In Touch
            </span>

            <h2 className="mt-5 font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold leading-[1.12] text-[#353344]">
              Let&apos;s Create Something{' '}
              <span className="italic font-semibold text-[#6B4C7A]">
                Meaningful Together.
              </span>
            </h2>

            <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-[#4E4A5F]">
              Have an opportunity, collaboration, or project in mind? I&apos;d love to connect and explore how we can make it happen.
            </p>

            <div className="mt-8 space-y-3.5">
              <div className="flex items-center gap-3.5 rounded-2xl bg-white/75 border border-white px-4 py-3.5 backdrop-blur-md shadow-xs">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F8DDE5] text-[#8A4B62]">
                  <User className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[10.5px] font-semibold uppercase tracking-wider text-[#5A576B]">
                    Name
                  </p>
                  <p className="text-sm font-semibold text-[#353344]">{PROFILE.name}</p>
                </div>
              </div>

              <div className="flex items-center gap-3.5 rounded-2xl bg-white/75 border border-white px-4 py-3.5 backdrop-blur-md shadow-xs">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#DDF1E5] text-[#3A6B52]">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[10.5px] font-semibold uppercase tracking-wider text-[#5A576B]">
                    Location
                  </p>
                  <p className="text-sm font-semibold text-[#353344]">{PROFILE.location}</p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 rounded-2xl bg-white/75 border border-white px-4 py-3.5 backdrop-blur-md shadow-xs">
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E6DDF5] text-[#5D4570]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10.5px] font-semibold uppercase tracking-wider text-[#5A576B]">
                      Email
                    </p>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-sm font-semibold text-[#353344] hover:text-[#6B4C7A] transition-colors truncate block"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E6DDF5]/70 text-[#5D4570] hover:bg-[#353344] hover:text-white transition-colors cursor-pointer"
                >
                  {copiedEmail ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#353344] px-6 py-3 text-sm font-semibold text-[#FFFDF8] shadow-[0_12px_26px_-12px_rgba(53,51,68,0.45)] transition-all duration-200 hover:bg-[#5D4570] hover:-translate-y-0.5"
              >
                <Mail className="h-4 w-4" />
                Email Me
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white/88 border border-white px-6 py-3 text-sm font-semibold text-[#353344] shadow-xs transition-all duration-200 hover:bg-white hover:text-[#6B4C7A] hover:-translate-y-0.5"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
                <ExternalLink className="h-3.5 w-3.5 opacity-65" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-7 rounded-[2rem] bg-white/88 border border-white p-6 sm:p-8 shadow-[0_28px_64px_-24px_rgba(93,69,112,0.28)] backdrop-blur-xl"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 pb-5 border-b border-[#E6DDF5]/80">
              <div>
                <h3 className="font-display text-2xl font-bold text-[#353344]">
                  Send a Message
                </h3>
                <p className="mt-1 text-xs text-[#5A576B]">
                  Compose your inquiry below to open a pre-filled draft in your email client.
                </p>
              </div>
              <span className="rounded-full bg-[#FFF1CC] border border-[#EFE0AE] px-3 py-1 text-[11px] font-semibold text-[#7D6122]">
                Email Draft Mode
              </span>
            </div>

            <div className="mt-5 rounded-2xl bg-[#FFFDF8] border border-[#E6DDF5] p-3.5 flex items-start gap-2.5 text-xs text-[#4E4A5F] leading-relaxed">
              <Info className="h-4 w-4 text-[#6B4C7A] shrink-0 mt-0.5" />
              <p>
                <strong className="text-[#353344]">Backend not connected:</strong> This static portfolio does not store or silently send form submissions. Submitting opens your email app with a ready-to-send draft addressed to{' '}
                <span className="font-semibold text-[#353344]">{PROFILE.email}</span> (or connect Formspree / Web3Forms / EmailJS to enable direct server delivery).
              </p>
            </div>

            <form onSubmit={handleOpenMailDraft} noValidate className="mt-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-[#353344] mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className={`w-full rounded-2xl border bg-[#FFFDF8] px-4 py-3 text-sm text-[#353344] placeholder:text-[#908B9F] transition-colors focus:bg-white ${
                      errors.name ? 'border-rose-400' : 'border-[#E6DDF5] focus:border-[#9E84C9]'
                    }`}
                  />
                  {errors.name && <p className="mt-1 text-xs text-rose-700">{errors.name}</p>}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-[#353344] mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className={`w-full rounded-2xl border bg-[#FFFDF8] px-4 py-3 text-sm text-[#353344] placeholder:text-[#908B9F] transition-colors focus:bg-white ${
                      errors.email ? 'border-rose-400' : 'border-[#E6DDF5] focus:border-[#9E84C9]'
                    }`}
                  />
                  {errors.email && <p className="mt-1 text-xs text-rose-700">{errors.email}</p>}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold text-[#353344] mb-1.5"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Opportunity, collaboration, or question"
                  className={`w-full rounded-2xl border bg-[#FFFDF8] px-4 py-3 text-sm text-[#353344] placeholder:text-[#908B9F] transition-colors focus:bg-white ${
                    errors.subject ? 'border-rose-400' : 'border-[#E6DDF5] focus:border-[#9E84C9]'
                  }`}
                />
                {errors.subject && <p className="mt-1 text-xs text-rose-700">{errors.subject}</p>}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-[#353344] mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Share a bit about the role, project, or idea..."
                  className={`w-full rounded-2xl border bg-[#FFFDF8] px-4 py-3 text-sm text-[#353344] placeholder:text-[#908B9F] transition-colors focus:bg-white resize-y ${
                    errors.message ? 'border-rose-400' : 'border-[#E6DDF5] focus:border-[#9E84C9]'
                  }`}
                />
                {errors.message && <p className="mt-1 text-xs text-rose-700">{errors.message}</p>}
              </div>

              {draftNotice && (
                <div className="rounded-2xl bg-[#E6DDF5]/60 border border-[#D4C6EC] px-4 py-3 text-xs text-[#353344]">
                  Your default email app should open with this draft ready to review and send. If it didn&apos;t launch, use <strong>Copy Draft</strong> below or email{' '}
                  <a href={`mailto:${PROFILE.email}`} className="font-semibold underline">
                    {PROFILE.email}
                  </a>
                  .
                </div>
              )}

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#353344] px-6 py-3.5 text-sm font-semibold text-[#FFFDF8] shadow-sm transition-all duration-200 hover:bg-[#5D4570] cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  Open Draft in Email App
                </button>

                <button
                  type="button"
                  onClick={handleCopyDraft}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D4C6EC] bg-white px-5 py-3.5 text-sm font-semibold text-[#353344] transition-colors hover:bg-[#E6DDF5]/50 cursor-pointer"
                >
                  {copiedDraft ? (
                    <>
                      <Check className="h-4 w-4 text-[#3A6B52]" />
                      Draft Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      Copy Draft
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
