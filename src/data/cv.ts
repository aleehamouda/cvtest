import { CV } from '@/types';

export const cvData: CV = {
  name: 'Alex Rivera',
  title: 'Senior Frontend Engineer',
  location: 'Berlin, Germany',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=AlexRivera',
  bio: 'I build accessible, performant web interfaces with React and TypeScript. Currently focused on design systems, developer experience, and clean UI architecture.',
  socials: [
    { platform: 'GitHub', url: 'https://github.com/example' },
    { platform: 'LinkedIn', url: 'https://linkedin.com/in/example' },
    { platform: 'Email', url: 'mailto:alex.rivera@example.com' },
  ],
  skills: [
    { name: 'TypeScript', category: 'Languages', proficiency: 5 },
    { name: 'JavaScript', category: 'Languages', proficiency: 5 },
    { name: 'Python', category: 'Languages', proficiency: 3 },
    { name: 'React', category: 'Frontend', proficiency: 5 },
    { name: 'Next.js', category: 'Frontend', proficiency: 4 },
    { name: 'Tailwind CSS', category: 'Frontend', proficiency: 4 },
    { name: 'Docker', category: 'DevOps', proficiency: 3 },
    { name: 'CI/CD', category: 'DevOps', proficiency: 3 },
    { name: 'AWS', category: 'DevOps', proficiency: 2 },
  ],
};
