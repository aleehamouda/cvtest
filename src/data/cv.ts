import type { Cv } from '../types';

export const cvFixture: Cv = {
  profile: {
    name: 'Alex Rivera',
    title: 'Senior Full-Stack Engineer',
    summary:
      'Engineering leader with 10+ years building resilient, high-throughput web platforms. Passionate about developer experience, clean architecture, and mentoring teams that ship with confidence.',
    email: 'alex.rivera@example.com',
    location: 'Remote / Berlin, DE',
    websiteUrl: 'https://alexrivera.dev',
    linkedInUrl: 'https://linkedin.com/in/alexrivera',
    githubUrl: 'https://github.com/arivera',
    avatarUrl: '/avatar.jpg',
  },
  experience: [
    {
      company: 'Nebula Systems',
      title: 'Staff Software Engineer',
      location: 'Remote',
      startDate: '2021-03-01',
      current: true,
      description:
        'Lead the platform engineering group responsible for core services serving 10M+ daily active users.',
      highlights: [
        'Architected a distributed event pipeline handling 50k events/sec with exactly-once semantics.',
        'Reduced CI/CD lead time by 60% through pipeline optimization and deployment guardrails.',
        'Mentored a team of 12 engineers across backend, frontend, and infrastructure disciplines.',
      ],
    },
    {
      company: 'Horizon Labs',
      title: 'Senior Full-Stack Developer',
      location: 'Berlin, DE',
      startDate: '2017-06-01',
      endDate: '2021-02-28',
      current: false,
      description:
        'Owned the design and delivery of customer-facing products in fintech and data analytics.',
      highlights: [
        'Built a real-time analytics dashboard used by 200+ enterprise clients.',
        'Introduced TypeScript and React Testing Library, raising test coverage from 40% to 85%.',
        'Led the migration from a monolithic PHP application to a microservices architecture.',
      ],
    },
    {
      company: 'Pixel Forge',
      title: 'Software Engineer',
      location: 'Munich, DE',
      startDate: '2014-09-01',
      endDate: '2017-05-31',
      current: false,
      description:
        'Developed responsive web applications and RESTful APIs for e-commerce clients.',
      highlights: [
        'Implemented headless CMS integrations for three major retail brands.',
        'Optimized frontend bundle sizes, improving mobile Lighthouse scores by 35%.',
      ],
    },
  ],
  education: [
    {
      institution: 'Technical University of Munich',
      degree: 'Master of Science',
      fieldOfStudy: 'Computer Science',
      location: 'Munich, DE',
      startDate: '2012-10-01',
      endDate: '2014-09-30',
      description:
        'Specialization in distributed systems and machine learning. Graduated with distinction.',
    },
    {
      institution: 'University of Buenos Aires',
      degree: 'Bachelor of Science',
      fieldOfStudy: 'Information Systems',
      location: 'Buenos Aires, AR',
      startDate: '2008-03-01',
      endDate: '2012-07-31',
    },
  ],
  skills: [
    { name: 'TypeScript', category: 'Languages', proficiency: 'expert' },
    { name: 'Node.js', category: 'Backend', proficiency: 'expert' },
    { name: 'React', category: 'Frontend', proficiency: 'expert' },
    { name: 'Next.js', category: 'Frontend', proficiency: 'advanced' },
    { name: 'PostgreSQL', category: 'Data', proficiency: 'advanced' },
    { name: 'Redis', category: 'Data', proficiency: 'advanced' },
    { name: 'Docker', category: 'DevOps', proficiency: 'advanced' },
    { name: 'Kubernetes', category: 'DevOps', proficiency: 'advanced' },
    { name: 'Terraform', category: 'DevOps', proficiency: 'intermediate' },
    { name: 'Python', category: 'Languages', proficiency: 'advanced' },
    { name: 'Go', category: 'Languages', proficiency: 'intermediate' },
    { name: 'GraphQL', category: 'Backend', proficiency: 'advanced' },
    { name: 'AWS', category: 'Cloud', proficiency: 'advanced' },
    { name: 'Rust', category: 'Languages', proficiency: 'beginner' },
  ],
};
