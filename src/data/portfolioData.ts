import { SITE_CONFIG } from '../config/siteConfig';
import type {
  AchievementItem,
  JourneyItem,
  ProjectItem,
  SkillItem,
} from '../types/portfolio';

export const SKILLS: SkillItem[] = [
  {
    id: 'python',
    name: 'Python',
    category: 'Languages',
    iconKey: 'Terminal',
    summary: 'Core language for AI experiments, scripting, and problem solving.',
    details:
      'I use Python as my primary language for exploring machine learning workflows, building automation scripts, processing text and image pipelines (such as OCR and TTS prototypes), and solving algorithmic challenges cleanly.',
    highlights: ['Scripting & Automation', 'Data Exploration', 'OCR / TTS Prototypes'],
    accent: '#818cf8',
  },
  {
    id: 'java',
    name: 'Java',
    category: 'Languages',
    iconKey: 'Coffee',
    summary: 'Structured object-oriented programming and core software foundations.',
    details:
      'Through coursework and coding practice, Java has sharpened my understanding of object-oriented design, strong typing, modularity, and writing maintainable logic for larger engineering applications.',
    highlights: ['OOP Principles', 'Data Structures', 'Structured Problem Solving'],
    accent: '#60a5fa',
  },
  {
    id: 'c',
    name: 'C',
    category: 'Languages',
    iconKey: 'Cpu',
    summary: 'Low-level logic, memory awareness, and algorithmic fundamentals.',
    details:
      'Working with C built my foundational intuition for how programs operate under the hood—pointers, control flow, memory discipline, and efficient logic that strengthens every higher-level language I learn.',
    highlights: ['Memory & Pointers', 'Core Algorithms', 'Systems Thinking'],
    accent: '#a78bfa',
  },
  {
    id: 'ai-ml',
    name: 'AI & Machine Learning',
    category: 'AI & Web',
    iconKey: 'BrainCircuit',
    summary: 'Academic specialization focused on intelligent, human-centered systems.',
    details:
      'As an undergraduate (UG) AI & ML engineering student, I am actively learning core statistical concepts, model pipelines, computer vision basics, optical character recognition, and practical ways to apply intelligent automation to everyday problems.',
    highlights: ['Applied ML Concepts', 'Assistive AI Ideas', 'Continuous Exploration'],
    accent: '#c084fc',
  },
  {
    id: 'react',
    name: 'React',
    category: 'AI & Web',
    iconKey: 'Atom',
    summary: 'Component-driven interfaces with smooth state and interactivity.',
    details:
      'I enjoy crafting responsive, modular React applications paired with TypeScript, combining clean state management with thoughtful motion and interactive UI patterns.',
    highlights: ['Reusable Components', 'TypeScript Integration', 'Interactive State'],
    accent: '#38bdf8',
  },
  {
    id: 'web-dev',
    name: 'Web Development',
    category: 'AI & Web',
    iconKey: 'Globe',
    summary: 'Modern, responsive frontend engineering from concept to deployment.',
    details:
      'From semantic HTML and Tailwind CSS layouts to accessible navigation, responsive grids, and interactive product prototypes, I focus on web experiences that feel fast, crisp, and effortless across devices.',
    highlights: ['Responsive Layouts', 'Modern CSS & Tailwind', 'Frontend Architecture'],
    accent: '#60a5fa',
  },
  {
    id: 'ui-ux',
    name: 'UI/UX Design',
    category: 'Design & Soft Skills',
    iconKey: 'Palette',
    summary: 'Visual storytelling, clean hierarchy, and user-first product thinking.',
    details:
      'Technology shines best when people love using it. I design interfaces with clear visual hierarchy, atmospheric lighting, balanced spacing, and intuitive flows—bridging engineering rigor with creative polish.',
    highlights: ['Visual Hierarchy', 'Wireframing & Flows', 'Design Systems'],
    accent: '#a855f7',
  },
  {
    id: 'problem-solving',
    name: 'Problem Solving',
    category: 'Design & Soft Skills',
    iconKey: 'Lightbulb',
    summary: 'Breaking ambiguous real-world challenges into actionable solutions.',
    details:
      'Hackathons and engineering projects trained me to analyze user pain points quickly, evaluate trade-offs, iterate under tight timelines, and collaborate toward practical, working concepts.',
    highlights: ['Analytical Breakdown', 'Hackathon Prototyping', 'Creative Iteration'],
    accent: '#818cf8',
  },
  {
    id: 'communication',
    name: 'Communication',
    category: 'Design & Soft Skills',
    iconKey: 'MessageSquareHeart',
    summary: 'Clear technical pitching, teamwork, and storytelling under pressure.',
    details:
      'Whether presenting ideas during national hackathons, documenting project concepts, or collaborating across teams, I value clarity, active listening, and explaining complex technology in an approachable way.',
    highlights: ['Technical Pitching', 'Team Collaboration', 'Structured Storytelling'],
    accent: '#c084fc',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'smartserve',
    title: 'SMARTSERVE',
    subtitle: 'Smart Menu & Ready Alert',
    status: 'Frontend Prototype / Concept',
    image: '/assets/smartserve.png',
    gallery: [
      {
        src: '/assets/smartserve.png',
        alt: 'SMARTSERVE project cover — Redesigning the Restaurant Ordering Experience',
        caption: 'SMARTSERVE cover showcasing smart menu, AI recommendations, ready-to-order alert, and server dashboard.',
        tag: 'Project Cover',
      },
      {
        src: '/images/project-smartserve.jpg',
        alt: 'SMARTSERVE floating glass digital menu and QR concept preview',
        caption: 'Concept visual showing the digital menu interface and QR-first ordering flow.',
        tag: 'Concept UI',
      },
      {
        src: '/images/gallery-smartserve-status.jpg',
        alt: 'SMARTSERVE order-ready alert stages concept preview',
        caption: 'Token progress tracker concept across Received, Preparing, and Ready Alert stages.',
        tag: 'Ready Alert Flow',
      },
    ],
    shortDescription:
      'A smart digital dining and ordering interface concept designed to streamline menu browsing, reduce counter crowding, and notify guests with clear order-ready alerts.',
    fullDescription:
      'SMARTSERVE reimagines the campus canteen and café experience by replacing long waiting queues with an intuitive digital menu and real-time-style order-ready alert flow. Designed with quick visual scanning in mind, the concept helps both customers and service counters stay coordinated during peak hours.',
    problemStatement:
      'Busy campus cafeterias and quick-service restaurants often suffer from crowded pickup counters, missed verbal order calls, and slow paper-menu ordering.',
    solutionOverview:
      'A clean, mobile-friendly menu and alert interface where diners browse categorized items, track preparation state visually, and receive a clear ready alert once their token is called—minimizing friction and wait anxiety.',
    note: 'Important note: The showcase visuals depict the frontend UI concept and interaction design. Live backend ordering, payments, and push-notification services are not currently connected.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'UI/UX Design', 'QR Flow Concept'],
    features: [
      'Digital menu layout organized for fast mobile scanning',
      'Visual token status stages (Received, Preparing, Ready Alert)',
      'Minimalist dark-mode aesthetic built for clarity in bright or dim spaces',
      'Designed around quick counter handoff and reduced queue congestion',
    ],
    githubUrl: SITE_CONFIG.projectLinks.smartserve.githubUrl,
    liveDemoUrl: SITE_CONFIG.projectLinks.smartserve.liveDemoUrl,
  },
  {
    id: 'ocr-tts-reader',
    title: 'OCR + TTS Book Reader',
    subtitle: 'Assistive Reading Concept',
    status: 'Assistive Tech Concept',
    image: '/images/ocr-tts-visionvoice.jpg',
    gallery: [
      {
        src: '/images/ocr-tts-visionvoice.jpg',
        alt: 'VISIONVOICE Smart Horizon hardware prototype for OCR + TTS Book Reader with camera module, Raspberry Pi enclosure, tactile buttons, and headphones',
        caption: 'VISIONVOICE (Smart Horizon) hardware prototype capturing printed pages and outputting spoken audio through headphones.',
        tag: 'Hardware Prototype',
      },
      {
        src: '/images/project-ocr-tts.jpg',
        alt: 'OCR + TTS Book Reader open glass book with optical scan beam and soundwaves',
        caption: 'Visual concept depicting printed pages transformed into accessible spoken narration.',
        tag: 'Concept Visual',
      },
      {
        src: '/images/gallery-ocr-tts-pipeline.jpg',
        alt: 'Document to optical character recognition to audio waveform pipeline diagram',
        caption: 'Conceptual pipeline: page scan → text extraction (OCR) → synthesized speech (TTS).',
        tag: 'Pipeline Concept',
      },
    ],
    shortDescription:
      'An assistive technology concept that turns printed pages into spoken audio by pairing Optical Character Recognition with natural Text-to-Speech narration.',
    fullDescription:
      'The OCR + TTS Book Reader explores how accessible AI pipelines can remove barriers for visually impaired learners, auditory learners, and students reading dense printed textbooks. By converting photographed or scanned text into clean readable output and speech, printed knowledge becomes portable and inclusive.',
    problemStatement:
      'Printed academic books and notes remain inaccessible to learners who rely on audio assistance or struggle with prolonged visual reading.',
    solutionOverview:
      'A conceptual two-stage pipeline: Optical Character Recognition extracts structured text from page images, followed by Text-to-Speech synthesis with planned playback speed and pause controls so learners can listen comfortably at their own pace.',
    note: 'Important note: This is an assistive reading concept and academic prototype exploration. No hosted production backend or live cloud OCR API is claimed to be connected in this portfolio.',
    technologies: ['Python', 'OCR Concepts', 'Text-to-Speech', 'Accessibility UX', 'AI/ML Exploration'],
    features: [
      'Page-to-text extraction pipeline concept using OCR',
      'Clean speech narration workflow for hands-free listening',
      'Focus on readability, high contrast, and simple user controls',
      'Designed with inclusive, student-friendly accessibility in mind',
    ],
    githubUrl: SITE_CONFIG.projectLinks.ocrTtsReader.githubUrl,
    liveDemoUrl: SITE_CONFIG.projectLinks.ocrTtsReader.liveDemoUrl,
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'sih-2025',
    year: '2025',
    title: 'Smart India Hackathon 2025 — Winner',
    organization: 'Smart India Hackathon (National Level · Hardware Edition)',
    category: 'Hackathon',
    featured: true,
    badge: 'Featured Honor',
    description:
      'Emerged as a winner at Smart India Hackathon 2025, collaborating across ideation, problem framing, prototyping, and high-stakes pitching to solve a real-world national challenge.',
    highlights: ['National-Level Win', 'Hardware Edition Grand Finale', 'December 8–12, 2025'],
    previewGallery: [
      {
        src: '/images/sih-certificate-2025.jpg',
        alt: 'Smart India Hackathon 2025 Winner Certificate awarded to Rajapriya S',
        caption:
          'Official Winner Certificate awarded to Rajapriya S at the Smart India Hackathon 2025 Hardware Edition Grand Finale (December 8–12, 2025).',
      },
      {
        src: '/images/sih-team-fab3.jpg',
        alt: 'Team FAB-3 receiving the ₹1,50,000 Smart India Hackathon 2025 Winner cheque',
        caption:
          'Team FAB-3 receiving the ₹1,50,000 Winner cheque at the Smart India Hackathon 2025 Hardware Edition Grand Finale.',
      },
      {
        src: '/images/sih-winner-cheque.jpg',
        alt: 'Rajapriya Shankar holding the ₹1,50,000 Winner cheque for Team FAB-3 at Banaras Hindu University',
        caption:
          'Rajapriya Shankar celebrating the Team FAB-3 win with the ₹1,50,000 cheque at Banaras Hindu University (12/12/2025).',
      },
    ],
    previewLabel: 'Smart India Hackathon 2025 — Winner Moments',
    previewHint:
      'Winner certificate and Grand Finale celebration photos from Smart India Hackathon 2025 (Team FAB-3).',
  },
  {
    id: 'smart-horizon-2026',
    year: '2026',
    title: 'Smart Horizon 2026 — Grand Finalist',
    organization: 'New Horizon College of Engineering, Bengaluru',
    category: 'Hackathon',
    featured: true,
    badge: 'Grand Finalist',
    description:
      'Grand Finalist at Smart Horizon 2026, a 48-hour international hackathon held at New Horizon College of Engineering, Bengaluru, competing under the Smart City theme.',
    highlights: ['48-Hour International Hackathon', 'Smart City Theme', '3–5 September 2026'],
    previewImage: '/images/smart-horizon-2026.jpg',
    previewLabel: 'Smart Horizon 2026 — Certificate',
    previewHint:
      'Certificate of Participation awarded to Rajapriya S (Rathinam Technical Campus) at Smart Horizon 2026: 48-Hour International Hackathon, New Horizon College of Engineering, Bengaluru (3rd–5th September 2026).',
  },
];

export const JOURNEY: JourneyItem[] = [
  {
    id: 'foundation',
    phase: 'Phase 01',
    period: 'First Year',
    title: 'Engineering Foundations',
    subtitle: 'Discovering Code & Logic',
    description:
      'Began my engineering degree in Artificial Intelligence & Machine Learning—building strong fundamentals in C, Python, Java, mathematics, and structured problem solving.',
    tags: ['C', 'Python', 'Java', 'Core CS'],
    iconKey: 'Compass',
  },
  {
    id: 'creation',
    phase: 'Phase 02',
    period: 'Early Projects',
    title: 'Building Concepts with Purpose',
    subtitle: 'From Ideas to Prototypes',
    description:
      'Explored practical, human-focused concepts including SMARTSERVE (smart menu & ready alert) and the OCR + TTS Book Reader assistive reading idea, blending software logic with UI/UX design.',
    tags: ['SMARTSERVE', 'OCR + TTS', 'UI/UX'],
    iconKey: 'Layers',
  },
  {
    id: 'breakthrough',
    phase: 'Phase 03',
    period: '2025',
    title: 'Smart India Hackathon 2025 Winner',
    subtitle: 'National-Level Milestone',
    description:
      'Tested ideas on a national stage at Smart India Hackathon 2025, strengthening teamwork, technical pitching, adaptability, and confidence in building solutions that create real impact.',
    tags: ['SIH 2025 Winner', 'Teamwork', 'Pitching'],
    iconKey: 'Trophy',
  },
  {
    id: 'present',
    phase: 'Phase 04',
    period: 'UG — Now',
    title: 'Creative AI & Web Craft',
    subtitle: 'Deepening AI + Frontend Mastery',
    description:
      'Deepening expertise across Machine Learning, React, TypeScript, modern web engineering, and interactive 3D experiences—shaping a distinctive blend of engineering rigor and creative design.',
    tags: ['AI & ML', 'React', 'Three.js', 'Design'],
    iconKey: 'Sparkles',
  },
  {
    id: 'future',
    phase: 'Phase 05',
    period: 'Looking Ahead',
    title: 'Future Ambitions',
    subtitle: 'Intelligent, Accessible Innovation',
    description:
      'Aiming to contribute to meaningful AI research, accessible assistive technologies, and standout creative software—continuously learning, shipping, and collaborating with ambitious builders.',
    tags: ['Applied AI', 'Accessibility', 'Innovation'],
    iconKey: 'Rocket',
  },
];
