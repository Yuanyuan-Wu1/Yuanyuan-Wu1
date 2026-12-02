export type NavLinkType = {
  name: string;
  url: string;
};

export type SocialLinkType = {
  icon: string;
  url: string;
};

export type CTAType = {
  title: string;
  url: string;
  sameTab?: boolean;
};

// env
export type ExperienceType = {
  role: string;
  company: string;
  companyUrl?: string;
  /** Sidebar tab label; defaults to company */
  tabLabel?: string;
  started: Date | string;
  upto: Date | 'present' | string;
  tasks: string[];
};

export interface ProjectType {
  id: string;
  name: string;
  url: string;
  repo: string;
  img?: string;
  video?: string;
  videoUrl?: string;
  year: number;
  tags: string[];
  /** Case-study fields: what hurt, what I built, and the key mechanism */
  friction?: string;
  system?: string;
  mechanism?: string;
  note?: string;
}

export interface ProjectsSectionType {
  title: string;
  projects: ProjectType[];
}

export type StringKeyValueType = {
  [link: string]: string;
};

export type Direction = 'up' | 'right' | 'down' | 'left';

export type SoftwareSkillType = { name: string; icon: string };

export type BreakpointType = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
