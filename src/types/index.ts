export interface SocialLink {
  platform: string;
  url: string;
}

export interface Skill {
  name: string;
  category: string;
  proficiency: number;
}

export interface CV {
  name: string;
  title: string;
  location: string;
  avatar: string;
  bio: string;
  socials: SocialLink[];
  skills: Skill[];
}
