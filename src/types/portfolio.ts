export type PortfolioIconKey =
  | "award"
  | "braces"
  | "cloud"
  | "database"
  | "layout-template"
  | "server"
  | "sparkles"
  | "trending-up"
  | "users"
  | "zap";

export type ContactItemType = "email" | "phone" | "location";

export interface PersonSocial {
  github: string;
  linkedin: string;
}

export interface ResumeAsset {
  path: string;
  downloadFilename: string;
}

export interface Person {
  name: string;
  roleTitle: string;
  availabilityBadge: string;
  footerTagline: string;
  summary: string;
  email: string;
  phone: string;
  location: string;
  social: PersonSocial;
  resume: ResumeAsset;
}

export interface Career {
  startDate: string;
}

export interface NavLink {
  id: string;
  label: string;
  href: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  icon: PortfolioIconKey;
  skills: string[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  role: string;
  responsibilities: string[];
  technologies: string[];
  icon: PortfolioIconKey;
  featured?: boolean;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  metrics: string;
  badge: string;
  icon: PortfolioIconKey;
}

export interface ExperienceEntry {
  id: string;
  company: string;
  position: string;
  period: string;
  description: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  description: string;
  file: string;
}

export interface Blog {
  id: string;
  title: string;
  platform: string;
  description: string;
  tags: string[];
  url: string;
}

export interface ContactItem {
  id: string;
  type: ContactItemType;
  label: string;
  value: string;
  href?: string;
}

export interface SocialLink {
  id: string;
  label: string;
  href: string;
}

export interface ContactSection {
  items: ContactItem[];
  social: SocialLink[];
}

export interface SectionCopy {
  eyebrow?: string;
  title: string;
  subtitle?: string;
}

export interface ExperienceTimelineSection {
  title: string;
}

export interface PortfolioSections {
  skills: SectionCopy;
  projects: SectionCopy;
  experienceImpact: SectionCopy;
  experienceTimeline: ExperienceTimelineSection;
  certifications: SectionCopy;
  blogs: SectionCopy;
  contact: SectionCopy;
}

export interface Portfolio {
  person: Person;
  career: Career;
  sections: PortfolioSections;
  navigation: NavLink[];
  skillCategories: SkillCategory[];
  projects: Project[];
  achievements: Achievement[];
  experience: ExperienceEntry[];
  certifications: Certification[];
  blogs: Blog[];
  contact: ContactSection;
}