/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ContactInfo {
  name: string;
  headline: string;
  location: string;
  phone: string;
  email: string;
  githubUrl: string;
  githubHandle: string;
  linkedinUrl: string;
  linkedinHandle: string;
  summary: string;
}

export interface Education {
  degree: string;
  institution: string;
  duration: string;
  gpa?: string;
  specialization?: string;
  location?: string;
  highlights?: string[];
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  mode: string;
  highlights: string[];
  tags: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
}

export interface Skill {
  name: string;
  category: 'language' | 'database' | 'tool' | 'ai-ml' | 'framework';
  level: number; // 0-100
  details?: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  details: string[];
  tech: string[];
  category: 'web' | 'database' | 'data';
  categoryLabel: string;
  simulationLogs: string[];
  link?: string;
  liveUrl?: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  platform?: string;
  credentialId?: string;
  date?: string;
  verifiedNote?: string;
}

export interface Activity {
  id: string;
  title: string;
  organization: string;
  date?: string;
  credentialId?: string;
  badge?: string;
  description: string;
}

export interface BootStep {
  text: string;
  delay: number;
  type: 'info' | 'success' | 'warning' | 'error';
}

export type TerminalTheme = 'classic-green' | 'amber-glow' | 'cyber-cyan' | 'matrix-white';
