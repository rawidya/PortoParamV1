export interface SkillItem {
  name: string;
  url: string;
  iconSlug?: string;
  category: string;
}

export interface SkillCategory {
  title: string;
  skills: SkillItem[];
}

export interface ExperienceItem {
  id: string;
  title: string;
  roleType: "Full-time" | "Internship" | "Contract" | "Part-time" | "Student / Freelance";
  company: string;
  companyUrl: string;
  period: string;
  isCurrent?: boolean;
  description: string;
  iconType: "security" | "code" | "cloud";
}

export interface ArticleItem {
  id: string;
  slug: string;
  title: string;
  date: string;
  readTime: string;
  summary: string;
  tags: string[];
  content: string[];
}

export interface DayContribution {
  date: string; // YYYY-MM-DD
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}
