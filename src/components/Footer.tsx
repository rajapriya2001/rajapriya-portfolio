import React from 'react';
import { Github, Heart, Instagram, Linkedin, Mail } from 'lucide-react';
import {
  SITE_CONFIG,
  getConfiguredUrl,
  isConfiguredEmail,
} from '../config/siteConfig';

export const Footer: React.FC = () => {
  const linkedinHref = getConfiguredUrl(SITE_CONFIG.contact.linkedinUrl);
  const githubHref = getConfiguredUrl(SITE_CONFIG.contact.githubUrl);
  const instagramHref = getConfiguredUrl(SITE_CONFIG.contact.instagramUrl);
  const emailHref = isConfiguredEmail(SITE_CONFIG.contact.email)
    ? `mailto:${SITE_CONFIG.contact.email}`
    : undefined;

  const socials = [
    { label: 'LinkedIn', href: linkedinHref, icon: Linkedin, hover: 'hover:border-violet-400/60' },
    { label: 'GitHub', href: githubHref, icon: Github, hover: 'hover:border-violet-400/60' },
    { label: 'Email', href: emailHref, icon: Mail, hover: 'hover:border-blue-400/60' },
    { label: 'Instagram', href: instagramHref, icon: Instagram, hover: 'hover:border-purple-400/60' },
  ];

  return (
    <footer className="relative border-t border-white/[0.08] bg-[#050508] py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 sm:flex-row sm:px-10 lg:px-14">
        <div className="flex flex-col items-center gap-1 sm:items-start">
          <span className="font-display text-base font-bold text-white">
            {SITE_CONFIG.identity.fullName}
          </span>
          <p className="text-xs text-slate-400">
            {SITE_CONFIG.identity.tagline}
          </p>
        </div>

        <div className="flex items-center gap-3">
          {socials.map(({ label, href, icon: Icon, hover }) => (
            <a
              key={label}
              href={href ?? '#contact'}
              target={href && href.startsWith('http') ? '_blank' : undefined}
              rel={href && href.startsWith('http') ? 'noopener noreferrer' : undefined}
              aria-label={href ? label : `${label} (configure in Contact section)`}
              className={`flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-slate-400 transition-all hover:text-white ${hover}`}
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}
        </div>

        <p className="inline-flex items-center gap-1.5 text-xs text-slate-500">
          Crafted with <Heart className="h-3.5 w-3.5 text-violet-400" /> © {new Date().getFullYear()} Rajapriya Shankar
        </p>
      </div>
    </footer>
  );
};
