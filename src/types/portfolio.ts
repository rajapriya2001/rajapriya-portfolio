export type NavSectionId =
  | 'home'
  | 'about'
  | 'skills'
  | 'projects'
  | 'achievements'
  | 'journey'
  | 'contact';

export interface SkillItem {
  id: string;
  name: string;
  category: 'Languages' | 'AI & Web' | 'Design & Soft Skills';
  iconKey: string;
  summary: string;
  details: string;
  highlights: string[];
  accent: string;
}

export interface ProjectGalleryItem {
  src: string;
  alt: string;
  caption: string;
  tag: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  status: string;
  isComingSoon?: boolean;
  image: string;
  gallery: ProjectGalleryItem[];
  shortDescription: string;
  fullDescription: string;
  problemStatement: string;
  solutionOverview: string;
  note?: string;
  technologies: string[];
  features: string[];
  githubUrl: string;
  liveDemoUrl: string;
}

export interface AchievementGalleryItem {
  src: string;
  alt: string;
  caption?: string;
}

export interface AchievementItem {
  id: string;
  year: string;
  title: string;
  organization: string;
  category: 'Hackathon' | 'Workshop' | 'Certificate' | 'Milestone';
  featured?: boolean;
  description: string;
  badge: string;
  /** Optional real photo/certificate image path placed in public/images/certificates/ */
  previewImage?: string;
  /** Optional multi-image gallery for an achievement card and lightbox */
  previewGallery?: AchievementGalleryItem[];
  previewLabel: string;
  previewHint: string;
  highlights?: string[];
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  platform: 'Coursera' | 'LinkedIn Learning';
  kind: 'Professional Certificate' | 'Course Certificate';
  fileType: 'pdf' | 'image';
  fileUrl: string;
  previewUrl: string;
  downloadName: string;
  issuedDate: string;
  courseCount?: string;
  verifyUrl?: string;
  certificateId?: string;
}

export interface JourneyItem {
  id: string;
  phase: string;
  period: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  iconKey: string;
}
