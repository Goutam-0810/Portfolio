// types.ts
export interface Project {
  title: string;
  subtitle?: string;
  githubUrl: string;
  stack: string[];
  highlights: string[];
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface EducationInfo {
  university: string;
  location: string;
  degree: string;
  dates: string;
  cgpa: string;
}

export interface ExperienceInfo {
  company: string;
  role: string;
  dates: string;
  location: string;
  stack: string[];
  highlights: string[];
}

export interface ThemeColors {
  primary: string;
  background: string;
  card: string;
  cardBorder: string;
  textPrimary: string;
  textSecondary: string;
  textAccent: string;
}

export interface Theme {
  name: string;
  type: 'dark' | 'light';
  colors: ThemeColors;
}
