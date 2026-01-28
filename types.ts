
export interface Education {
  examination: string;
  university: string;
  institute: string;
  year: string;
  cpi: string;
}

export interface Project {
  title: string;
  period: string;
  description: string;
  highlights: string[];
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  details: string[];
}

export interface SkillSet {
  category: string;
  skills: string[];
}
