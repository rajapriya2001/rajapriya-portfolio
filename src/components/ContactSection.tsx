import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  Github,
  Instagram,
  Linkedin,
  Loader2,
  Mail,
  Send,
  X,
} from 'lucide-react';
import {
  SITE_CONFIG,
  getConfiguredUrl,
  isConfiguredEmail,
} from '../config/siteConfig';
import { SectionHeading } from './SectionHeading';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

type SubmitStatus = 'idle' | 'submitting' | 'sent' | 'validated-local' | 'error';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface ContactSectionProps {
  onCloseBook?: () => void;
}

/**
 * Dreamy 3D floating envelope with warm glowing heart wax seal inspired by
 * the user's reference image, styled to harmonize with the dark purple theme.
 */
const FloatingEnvelope3D: React.FC<{ onClick: () => void }> = ({ onClick }) => {
  return (
    <div className="flex h-full min-h-[400px] flex-col items-center justify-center py-6">
      <motion.button
        type="button"
        onClick={onClick}
        aria-label="Open message box"
        initial={{ opacity: 0, y: 20, scale: 0.94 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        whileHover={{ scale: 1.05, rotate: -1 }}
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        style={{ perspective: '1200px' }}
        className="group relative flex flex-col items-center outline-none focus-visible:ring-2 focus-visible:ring-amber-300/70 focus-visible:ring-offset-4 focus-visible:ring-offset-[#07070b] rounded-3xl"
      >
        {/* Warm + soft violet ambient halo behind floating envelope */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <motion.div
            animate={{ scale: [1, 1.09, 1], opacity: [0.58, 0.85, 0.58] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            className="h-[260px] w-[360px] rounded-full blur-[78px]"
            style={{
              background:
                'radial-gradient(circle, rgba(253, 186, 116, 0.48) 0%, rgba(167, 139, 250, 0.3) 55%, transparent 100%)',
            }}
          />
        </div>

        {/* Weightless floating envelope body */}
        <motion.div
          animate={{ y: [0, -14, 0], rotate: [-4, -2, -4] }}
          transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformStyle: 'preserve-3d' }}
          className="relative h-[220px] w-[320px] sm:h-[255px] sm:w-[375px]"
        >
          {/* Main plush rounded envelope base */}
          <div
            className="relative h-full w-full overflow-hidden rounded-[22px] border border-amber-100/50"
            style={{
              background:
                'linear-gradient(155deg, #f9e6db 0%, #ecd2ca 52%, #d9b8b4 100%)',
              boxShadow:
                '0 34px 70px rgba(0, 0, 0, 0.72), 0 0 55px rgba(253, 186, 116, 0.25), inset 0 2px 6px rgba(255, 255, 255, 0.75), inset 0 -10px 24px rgba(138, 92, 88, 0.28)',
            }}
          >
            {/* Envelope diagonal side & bottom folds */}
            <svg
              viewBox="0 0 380 260"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="absolute inset-0 h-full w-full"
            >
              <defs>
                <linearGradient id="envLeft" x1="0" y1="0" x2="180" y2="140" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#f8e3d9" />
                  <stop offset="1" stopColor="#dcbab4" />
                </linearGradient>
                <linearGradient id="envRight" x1="380" y1="0" x2="200" y2="140" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#f4dad0" />
                  <stop offset="1" stopColor="#d4b0aa" />
                </linearGradient>
                <linearGradient id="envBottom" x1="190" y1="125" x2="190" y2="260" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#ffedd5" />
                  <stop offset="0.32" stopColor="#f2d6cb" />
                  <stop offset="1" stopColor="#cfa9a4" />
                </linearGradient>
                <linearGradient id="envTopFlap" x1="190" y1="0" x2="190" y2="152" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#fdf1e8" />
                  <stop offset="0.65" stopColor="#edd1c7" />
                  <stop offset="1" stopColor="#e1bfb5" />
                </linearGradient>
                <filter id="flapShadow" x="-10%" y="-10%" width="120%" height="140%">
                  <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#6b3f36" floodOpacity="0.28" />
                </filter>
                <filter id="innerGlow" x="-30%" y="-30%" width="160%" height="160%">
                  <feGaussianBlur stdDeviation="8" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Left triangular fold */}
              <path d="M0 0 L190 132 L0 260 Z" fill="url(#envLeft)" />
              {/* Right triangular fold */}
              <path d="M380 0 L190 132 L380 260 Z" fill="url(#envRight)" />
              {/* Bottom triangular fold */}
              <path d="M0 260 L190 116 L380 260 Z" fill="url(#envBottom)" />

              {/* Warm luminous seam glow radiating along fold creases */}
              <path
                d="M18 14 L190 132 L362 14"
                stroke="#fff4d6"
                strokeWidth="4.5"
                strokeOpacity="0.82"
                filter="url(#innerGlow)"
              />

              {/* Top plush flap (lifts subtly on hover) */}
              <g
                filter="url(#flapShadow)"
                className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-2"
              >
                <path
                  d="M0 8 Q0 0 12 0 L368 0 Q380 0 380 8 L208 134 Q190 147 172 134 Z"
                  fill="url(#envTopFlap)"
                />
              </g>
            </svg>

            {/* Glowing warm light bursting softly from the heart seal & diagonal folds */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center"
            >
              <motion.div
                animate={{ opacity: [0.68, 0.96, 0.68], scale: [0.96, 1.08, 0.96] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
                className="h-44 w-60 rounded-full blur-2xl"
                style={{
                  background:
                    'radial-gradient(circle, rgba(255, 247, 214, 0.88) 0%, rgba(253, 186, 116, 0.5) 45%, transparent 78%)',
                }}
              />
            </div>

            {/* Glowing Wax Heart Seal — dead center over the fold intersection */}
            <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center pt-[2%] transition-transform duration-300 group-hover:scale-110">
              <motion.div
                animate={{
                  scale: [1, 1.07, 1],
                  filter: [
                    'drop-shadow(0 0 18px rgba(251, 191, 36, 0.78))',
                    'drop-shadow(0 0 30px rgba(253, 186, 116, 0.95))',
                    'drop-shadow(0 0 18px rgba(251, 191, 36, 0.78))',
                  ],
                }}
                transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
              >
                <svg
                  width="82"
                  height="78"
                  viewBox="0 0 88 84"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="block"
                >
                  <defs>
                    <radialGradient id="waxRim" cx="50%" cy="42%" r="55%">
                      <stop offset="0%" stopColor="#fde6b4" />
                      <stop offset="48%" stopColor="#e58e58" />
                      <stop offset="100%" stopColor="#b85b35" />
                    </radialGradient>
                    <radialGradient id="heartCore" cx="50%" cy="45%" r="60%">
                      <stop offset="0%" stopColor="#ffffff" />
                      <stop offset="55%" stopColor="#fef3c7" />
                      <stop offset="100%" stopColor="#fcd34d" />
                    </radialGradient>
                  </defs>
                  {/* Organic sculpted wax seal silhouette */}
                  <path
                    d="M44 74 C22 61 9 47 9 28 C9 15 19 6 31 6 C37 6 41 9 44 14 C47 9 51 6 57 6 C69 6 79 15 79 28 C79 47 66 61 44 74 Z"
                    fill="url(#waxRim)"
                    stroke="#9c4828"
                    strokeWidth="1.5"
                  />
                  {/* Inner radiant glowing heart */}
                  <path
                    d="M44 62 C29 52 19 41 19 28 C19 20 25 14 32 14 C37 14 41 17 44 22 C47 17 51 14 56 14 C63 14 69 20 69 28 C69 41 59 52 44 62 Z"
                    fill="url(#heartCore)"
                  />
                </svg>
              </motion.div>
            </div>
          </div>

          {/* Ground shadow beneath floating envelope */}
          <motion.div
            aria-hidden="true"
            animate={{ scaleX: [1, 0.84, 1], opacity: [0.55, 0.3, 0.55] }}
            transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
            className="mx-auto mt-8 h-5 w-[72%] rounded-full blur-xl"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(251, 191, 36, 0.42) 0%, rgba(139, 92, 246, 0.28) 55%, transparent 100%)',
            }}
          />
        </motion.div>

        {/* Clean minimal prompt below floating mail */}
        <div className="mt-2 flex flex-col items-center gap-1 text-center">
          <span className="font-display text-sm font-semibold tracking-wide text-amber-100/95 transition-colors group-hover:text-white">
            Click the mail to write a message
          </span>
          <span className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-zinc-400">
            Opens message box
          </span>
        </div>
      </motion.button>
    </div>
  );
};

export const ContactSection: React.FC<ContactSectionProps> = ({ onCloseBook }) => {
  const [messageOpen, setMessageOpen] = useState(false);
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [statusMessage, setStatusMessage] = useState<string>('');

  const configuredEmail = isConfiguredEmail(SITE_CONFIG.contact.email)
    ? SITE_CONFIG.contact.email
    : undefined;
  const linkedinHref = getConfiguredUrl(SITE_CONFIG.contact.linkedinUrl);
  const githubHref = getConfiguredUrl(SITE_CONFIG.contact.githubUrl);
  const instagramHref = getConfiguredUrl(SITE_CONFIG.contact.instagramUrl);

  const validateField = (name: keyof FormValues, value: string): string | undefined => {
    const trimmed = value.trim();
    if (name === 'name' && (!trimmed || trimmed.length < 2)) {
      return 'Please enter your name (at least 2 characters).';
    }
    if (name === 'email' && (!trimmed || !EMAIL_PATTERN.test(trimmed))) {
      return 'Please enter a valid email address.';
    }
    if (name === 'subject' && (!trimmed || trimmed.length < 3)) {
      return 'Please add a short subject line (at least 3 characters).';
    }
    if (name === 'message' && (!trimmed || trimmed.length < 10)) {
      return 'Please write a message of at least 10 characters.';
    }
    return undefined;
  };

  const validateAll = (data: FormValues): FormErrors => {
    const next: FormErrors = {};
    (Object.keys(data) as Array<keyof FormValues>).forEach((key) => {
      const err = validateField(key, data[key]);
      if (err) next[key] = err;
    });
    return next;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (status !== 'idle' && status !== 'submitting') {
      setStatus('idle');
      setStatusMessage('');
    }
  };

  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const fieldName = e.target.name as keyof FormValues;
    const error = validateField(fieldName, e.target.value);
    setErrors((prev) => ({ ...prev, [fieldName]: error }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateAll(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus('error');
      setStatusMessage('Please fix the highlighted fields before submitting.');
      return;
    }

    setErrors({});
    const endpoint = SITE_CONFIG.contact.formspreeEndpoint.trim();

    if (endpoint && endpoint.startsWith('https://')) {
      setStatus('submitting');
      setStatusMessage('');
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(values),
        });
        if (!res.ok) throw new Error('Submission failed');
        setStatus('sent');
        setStatusMessage(
          'Your message has been sent successfully. Thank you for reaching out!'
        );
        setValues({ name: '', email: '', subject: '', message: '' });
      } catch {
        setStatus('error');
        setStatusMessage(
          'Could not send message via the configured endpoint. Please try again or reach out directly via email.'
        );
      }
      return;
    }

    setStatus('validated-local');
    setStatusMessage(
      'Your message passed validation! To deliver emails directly, add your Formspree endpoint in src/config/siteConfig.ts.'
    );
  };

  const mailtoDraft = configuredEmail
    ? `mailto:${configuredEmail}?subject=${encodeURIComponent(
        values.subject || "Hello Rajapriya — Let's Connect"
      )}&body=${encodeURIComponent(
        `Hi Rajapriya,\n\n${values.message || ''}\n\n— ${values.name || ''} (${values.email || ''})`
      )}`
    : undefined;

  return (
    <section
      id="contact"
      className="relative scroll-mt-16 overflow-hidden border-t border-white/[0.06] bg-[#07070b] py-28 sm:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 h-[380px] w-[680px] -translate-x-1/2 rounded-full bg-indigo-600/12 blur-[160px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-10 lg:px-14">
        <SectionHeading
          chapter="Scene 08 — Closing Frame"
          eyebrow="Get In Touch"
          title="Let's build what's next."
          accentWord="next."
          subtitle="Open to collaborations, hackathon ideas, creative AI projects, and meaningful conversations."
        />

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Written Letter to Visitors (stationary stationery card) */}
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex justify-center lg:col-span-5"
          >
            {/* Subtle static ambient halo behind the letter */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 flex items-center justify-center"
            >
              <div
                className="h-[85%] w-[88%] rounded-full opacity-45 blur-[70px]"
                style={{
                  background:
                    'radial-gradient(circle, rgba(167, 139, 250, 0.34) 0%, rgba(244, 214, 230, 0.2) 55%, transparent 100%)',
                }}
              />
            </div>

            <article
              aria-label="A letter from Rajapriya Shankar"
              className="relative w-full max-w-[460px] rounded-[24px] border border-white/80 p-8 sm:p-9"
              style={{
                background:
                  'linear-gradient(155deg, #f9f3f8 0%, #f2e9f4 55%, #e8dce9 100%)',
                boxShadow:
                  '0 32px 72px rgba(0, 0, 0, 0.62), 0 0 42px rgba(167, 139, 250, 0.14), inset 0 2px 0 rgba(255, 255, 255, 0.9), inset 0 -8px 20px rgba(112, 74, 128, 0.08)',
              }}
            >
              {/* Subtle stationery fold sheen along top edge */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent"
              />

              <h3 className="font-display text-3xl font-bold italic tracking-tight text-[#2e1934] sm:text-[2.1rem]">
                Dear Visitor,
              </h3>

              <p className="mt-4 text-[0.95rem] leading-relaxed text-[#4f3954]">
                Thank you for visiting my little creative space! I&apos;d love to
                connect, exchange ideas and build something meaningful together.
              </p>

              <p className="mt-6 text-[0.92rem] font-medium text-[#3b2640]">
                Find me here:
              </p>

              <div className="mt-3 flex flex-col gap-1.5">
                {configuredEmail ? (
                  <a
                    href={`mailto:${configuredEmail}`}
                    title={`Email ${configuredEmail}`}
                    className="group flex items-center gap-3 rounded-xl px-2.5 py-2 -mx-2.5 text-[#3b2640] transition-all duration-200 hover:translate-x-1 hover:bg-[#7c3aed]/[0.08]"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center text-[#6d4aff] transition-transform duration-200 group-hover:scale-110">
                      <Mail className="h-[19px] w-[19px]" strokeWidth={1.9} />
                    </span>
                    <span className="flex min-w-0 flex-col leading-tight">
                      <span className="font-display text-[0.96rem] font-semibold tracking-tight group-hover:text-[#4c1d95]">
                        Email
                      </span>
                      <span className="truncate text-[0.78rem] font-medium text-[#6d5473] group-hover:text-[#5b21b6]">
                        {configuredEmail}
                      </span>
                    </span>
                  </a>
                ) : null}

                {linkedinHref ? (
                  <a
                    href={linkedinHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Open LinkedIn profile"
                    className="group flex items-center gap-3 rounded-xl px-2.5 py-2 -mx-2.5 text-[#3b2640] transition-all duration-200 hover:translate-x-1 hover:bg-[#7c3aed]/[0.08]"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center text-[#6d4aff] transition-transform duration-200 group-hover:scale-110">
                      <Linkedin className="h-[19px] w-[19px]" strokeWidth={1.9} />
                    </span>
                    <span className="font-display text-[0.96rem] font-semibold tracking-tight group-hover:text-[#4c1d95]">
                      LinkedIn
                    </span>
                  </a>
                ) : null}

                {githubHref ? (
                  <a
                    href={githubHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Open GitHub profile"
                    className="group flex items-center gap-3 rounded-xl px-2.5 py-2 -mx-2.5 text-[#3b2640] transition-all duration-200 hover:translate-x-1 hover:bg-[#7c3aed]/[0.08]"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center text-[#6d4aff] transition-transform duration-200 group-hover:scale-110">
                      <Github className="h-[19px] w-[19px]" strokeWidth={1.9} />
                    </span>
                    <span className="font-display text-[0.96rem] font-semibold tracking-tight group-hover:text-[#4c1d95]">
                      GitHub
                    </span>
                  </a>
                ) : null}

                {instagramHref ? (
                  <a
                    href={instagramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Open Instagram profile"
                    className="group flex items-center gap-3 rounded-xl px-2.5 py-2 -mx-2.5 text-[#3b2640] transition-all duration-200 hover:translate-x-1 hover:bg-[#7c3aed]/[0.08]"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center text-[#6d4aff] transition-transform duration-200 group-hover:scale-110">
                      <Instagram className="h-[19px] w-[19px]" strokeWidth={1.9} />
                    </span>
                    <span className="font-display text-[0.96rem] font-semibold tracking-tight group-hover:text-[#4c1d95]">
                      Instagram
                    </span>
                  </a>
                ) : null}
              </div>

              <div className="my-6 h-px w-full bg-[#cbb9d3]/75" />

              <div>
                <p className="font-display text-2xl font-bold italic tracking-tight text-[#2e1934]">
                  Warm regards,
                </p>
                <p className="mt-1.5 font-display text-[0.95rem] font-bold text-[#1f1224]">
                  Rajapriya Shankar
                </p>
              </div>
            </article>
          </motion.div>

          {/* Right Column: Floating 3D Mail Envelope OR Unfolded Message Box */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {!messageOpen ? (
                <motion.div
                  key="floating-mail"
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9, y: -16 }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                >
                  <FloatingEnvelope3D onClick={() => setMessageOpen(true)} />
                </motion.div>
              ) : (
                <motion.form
                  key="message-form"
                  onSubmit={handleSubmit}
                  noValidate
                  initial={{ opacity: 0, y: 28, scale: 0.94, rotateX: -10 }}
                  animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
                  exit={{ opacity: 0, y: 20, scale: 0.94 }}
                  transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    perspective: '1200px',
                    background:
                      'linear-gradient(155deg, #f9f3f8 0%, #f2e9f4 55%, #e8dce9 100%)',
                    boxShadow:
                      '0 32px 72px rgba(0, 0, 0, 0.62), 0 0 42px rgba(167, 139, 250, 0.16), inset 0 2px 0 rgba(255, 255, 255, 0.9), inset 0 -8px 20px rgba(112, 74, 128, 0.08)',
                  }}
                  className="relative rounded-[24px] border border-white/80 p-7 sm:p-9"
                >
                  {/* Subtle stationery fold sheen along top edge */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent"
                  />

                  {/* Form Header + Fold Back to Envelope Button */}
                  <div className="mb-6 flex items-center justify-between border-b border-[#cbb9d3]/75 pb-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#6d4aff]/12 text-[#6d4aff]">
                        <Mail className="h-[19px] w-[19px]" strokeWidth={1.9} />
                      </span>
                      <div>
                        <h3 className="font-display text-2xl font-bold italic tracking-tight text-[#2e1934]">
                          Send a Message
                        </h3>
                        <p className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-[#6d5473]">
                          To Rajapriya Shankar
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setMessageOpen(false)}
                      aria-label="Close message box and return to envelope"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#cbb9d3] bg-white/65 px-3.5 py-1.5 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-[#3b2640] transition-colors hover:border-[#6d4aff] hover:bg-white hover:text-[#4c1d95]"
                    >
                      <span>Close</span>
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-[#3b2640]"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={values.name}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'error-contact-name' : undefined}
                        placeholder="Your full name"
                        className={`w-full rounded-xl border bg-white/75 px-4 py-3 text-sm text-[#2e1934] placeholder-[#8f7796] outline-none transition-all focus:bg-white focus:ring-2 ${
                          errors.name
                            ? 'border-rose-400 focus:ring-rose-400/25'
                            : 'border-[#cbb9d3] focus:border-[#6d4aff] focus:ring-[#6d4aff]/20'
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="error-contact-name"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1 text-xs font-medium text-rose-700"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-[#3b2640]"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'error-contact-email' : undefined}
                        placeholder="you@example.com"
                        className={`w-full rounded-xl border bg-white/75 px-4 py-3 text-sm text-[#2e1934] placeholder-[#8f7796] outline-none transition-all focus:bg-white focus:ring-2 ${
                          errors.email
                            ? 'border-rose-400 focus:ring-rose-400/25'
                            : 'border-[#cbb9d3] focus:border-[#6d4aff] focus:ring-[#6d4aff]/20'
                        }`}
                      />
                      {errors.email && (
                        <p
                          id="error-contact-email"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1 text-xs font-medium text-rose-700"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-5">
                    <label
                      htmlFor="contact-subject"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-[#3b2640]"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={values.subject}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={errors.subject ? 'error-contact-subject' : undefined}
                      placeholder="Collaboration, project idea, or hello"
                      className={`w-full rounded-xl border bg-white/75 px-4 py-3 text-sm text-[#2e1934] placeholder-[#8f7796] outline-none transition-all focus:bg-white focus:ring-2 ${
                        errors.subject
                          ? 'border-rose-400 focus:ring-rose-400/25'
                          : 'border-[#cbb9d3] focus:border-[#6d4aff] focus:ring-[#6d4aff]/20'
                      }`}
                    />
                    {errors.subject && (
                      <p
                        id="error-contact-subject"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1 text-xs font-medium text-rose-700"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  <div className="mt-5">
                    <div className="mb-1.5 flex items-center justify-between">
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#3b2640]"
                      >
                        Message
                      </label>
                      <span className="font-mono text-[0.65rem] text-[#6d5473]">
                        {values.message.trim().length} chars
                      </span>
                    </div>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={values.message}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'error-contact-message' : undefined}
                      placeholder="Tell me a bit about what you'd like to build or discuss..."
                      className={`w-full resize-none rounded-xl border bg-white/75 px-4 py-3 text-sm text-[#2e1934] placeholder-[#8f7796] outline-none transition-all focus:bg-white focus:ring-2 ${
                        errors.message
                          ? 'border-rose-400 focus:ring-rose-400/25'
                          : 'border-[#cbb9d3] focus:border-[#6d4aff] focus:ring-[#6d4aff]/20'
                      }`}
                    />
                    {errors.message && (
                      <p
                        id="error-contact-message"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1 text-xs font-medium text-rose-700"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {(status === 'sent' || status === 'validated-local' || status === 'error') &&
                    statusMessage && (
                      <div
                        role={status === 'error' ? 'alert' : 'status'}
                        aria-live="polite"
                        className={`mt-5 flex flex-col gap-3 rounded-2xl border p-4 text-xs sm:flex-row sm:items-center sm:justify-between ${
                          status === 'error'
                            ? 'border-rose-300 bg-rose-50 text-rose-900'
                            : 'border-emerald-300 bg-emerald-50 text-emerald-900'
                        }`}
                      >
                        <div className="flex items-start gap-2.5">
                          {status === 'error' ? (
                            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                          ) : (
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                          )}
                          <span>{statusMessage}</span>
                        </div>

                        {status === 'validated-local' && mailtoDraft && (
                          <a
                            href={mailtoDraft}
                            className="shrink-0 rounded-full border border-emerald-400 bg-emerald-600 px-3.5 py-1.5 text-center text-[0.7rem] font-semibold text-white hover:bg-emerald-700"
                          >
                            Open Email Draft
                          </a>
                        )}
                      </div>
                    )}

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#cbb9d3]/65 pt-5">
                    <p className="text-[0.7rem] text-[#6d5473]">
                      {SITE_CONFIG.contact.formspreeEndpoint
                        ? 'Connected to your configured mail endpoint.'
                        : 'Client-side validation active. Supply Formspree endpoint for live delivery.'}
                    </p>
                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#6d4aff] to-[#8b5cf6] px-7 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(109,74,255,0.34)] transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_30px_rgba(109,74,255,0.45)] disabled:opacity-65"
                    >
                      {status === 'submitting' ? (
                        <>
                          Sending...
                          <Loader2 className="h-4 w-4 animate-spin" />
                        </>
                      ) : (
                        <>
                          Send Message
                          <Send className="h-4 w-4" />
                        </>
                      )}
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Closing Scene Action — Return and Close the 3D Portfolio Book */}
        {onCloseBook && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="mt-20 flex flex-col items-center gap-3 border-t border-white/10 pt-14 text-center"
          >
            <p className="font-mono text-[0.66rem] uppercase tracking-[0.26em] text-zinc-500">
              End of Chapter · Thank You for Exploring
            </p>
            <button
              type="button"
              onClick={onCloseBook}
              className="group inline-flex items-center gap-3 rounded-full border border-violet-400/50 bg-gradient-to-r from-violet-600/25 via-indigo-600/25 to-blue-600/25 px-8 py-3.5 font-display text-sm font-semibold tracking-wide text-white shadow-[0_0_32px_rgba(139,92,246,0.28)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-300 hover:shadow-[0_0_46px_rgba(139,92,246,0.52)]"
            >
              <BookOpen className="h-4 w-4 text-violet-300 transition-transform duration-300 group-hover:scale-110" />
              <span>Close the Book</span>
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
};
