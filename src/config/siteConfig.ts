/**
 * ============================================================================
 * EDITABLE PORTFOLIO CONFIGURATION — RAJAPRIYA SHANKAR
 * ============================================================================
 * Update the bracketed placeholder values below with your real contact details,
 * social links, project repository/demo URLs, certificate image paths, and
 * optional contact form endpoint.
 *
 * No personal details or external accounts are hardcoded or invented here.
 */

export const SITE_CONFIG = {
  /** Core identity & role copy */
  identity: {
    fullName: 'RAJAPRIYA SHANKAR',
    firstName: 'RAJAPRIYA',
    lastName: 'SHANKAR',
    brandLabel: 'Rajapriya',
    greeting: "Hello, I'm",
    roleTop: 'Creative',
    roleMain: 'AI Developer',
    roleAccent: '& Innovator',
    tagline: 'Engineering Intelligence. Designing Experiences. Building the Future.',
    subtitle: 'AI & ML Student | Creative Developer | Innovator',
    educationLine: 'Undergraduate Engineering (UG) — AI & Machine Learning',
  },

  /** Contact email & real social profile URLs */
  contact: {
    email: 'rajapriya1407@gmail.com',
    linkedinUrl: 'https://www.linkedin.com/in/rajapriya-shankar-8002b2375/',
    githubUrl: 'https://github.com/rajapriya1407-boop',
    instagramUrl: 'https://www.instagram.com/rajapriya__shankar/',
    /**
     * Optional Formspree endpoint to enable real email delivery from the form.
     * Example: 'https://formspree.io/f/yourFormId'
     * Leave empty ('') until you supply your own credentials.
     */
    formspreeEndpoint: '',
  },

  /**
   * Place your actual resume PDF inside `public/assets/` and update this path
   * if you rename the file.
   */
  resume: {
    filePath: '/assets/Rajapriya_Shankar_Resume.pdf',
    downloadFilename: 'Rajapriya_Shankar_Resume.pdf',
    label: 'Resume',
  },

  /** Real uploaded portrait paths */
  portraits: {
    cutout: '/images/rajapriya-cutout.png',
    original: '/images/rajapriya-about.jpg',
  },

  /**
   * Replace with your real project GitHub repository & live deployment URLs.
   * Leave as placeholder string until ready.
   */
  projectLinks: {
    smartserve: {
      githubUrl: '[YOUR_SMARTSERVE_GITHUB_URL]',
      liveDemoUrl: '[YOUR_SMARTSERVE_DEMO_URL]',
    },
    ocrTtsReader: {
      githubUrl: '[YOUR_OCR_TTS_GITHUB_URL]',
      liveDemoUrl: '[YOUR_OCR_TTS_DEMO_URL]',
    },
    futureAiProjects: {
      githubUrl: '[YOUR_FUTURE_AI_GITHUB_URL]',
      liveDemoUrl: '[YOUR_FUTURE_AI_DEMO_URL]',
    },
  },
} as const;

/** Returns true only when a placeholder value has been replaced with a real email. */
export function isConfiguredEmail(value: string): boolean {
  const trimmed = value.trim();
  return (
    trimmed.length > 0 &&
    !trimmed.startsWith('[') &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)
  );
}

/** Returns true only when a placeholder value has been replaced with a valid http(s) URL. */
export function isConfiguredUrl(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed || trimmed.startsWith('[')) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

/** Returns safe clickable URL or undefined when still unconfigured. */
export function getConfiguredUrl(value: string): string | undefined {
  return isConfiguredUrl(value) ? value.trim() : undefined;
}
