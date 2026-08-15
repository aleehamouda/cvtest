import { Project } from '@/types';

export const projects: Project[] = [
  {
    slug: 'ai-task-manager',
    name: 'AI Task Manager',
    summary:
      'An intelligent task management application powered by large language models.',
    description:
      'AI Task Manager is a full-stack application that helps users organize their work using natural language. Users can create, categorize, and prioritize tasks by typing or speaking naturally. The backend uses a fine-tuned LLM to extract intents and entities, stores them in a PostgreSQL database, and provides smart scheduling suggestions. The frontend is built with Next.js and Tailwind CSS for a responsive, accessible experience. The project includes real-time updates via WebSockets, dark mode, and offline support through service workers.',
    techStack: [
      'Next.js',
      'TypeScript',
      'PostgreSQL',
      'OpenAI API',
      'Tailwind CSS',
      'Prisma',
    ],
    repoUrl: 'https://github.com/example/ai-task-manager',
    demoUrl: 'https://ai-task-manager.example.com',
    featured: true,
  },
  {
    slug: 'ecommerce-api',
    name: 'Ecommerce API',
    summary: 'A RESTful API for managing products, orders, and payments.',
    description:
      'This project provides a robust backend for an ecommerce platform. It includes authentication, product catalog management, shopping cart functionality, order processing, and Stripe payment integration. The API is documented with OpenAPI and includes integration tests using Jest and Supertest.',
    techStack: ['Node.js', 'Express', 'MongoDB', 'Stripe', 'Jest'],
    demoUrl: 'https://ecommerce-api.example.com/docs',
    featured: true,
  },
  {
    slug: 'weather-dashboard',
    name: 'Weather Dashboard',
    summary:
      'A clean, responsive dashboard for visualizing weather data from public APIs.',
    description:
      'Weather Dashboard aggregates data from multiple public weather APIs and presents it in an easy-to-read interface. It supports location search, weekly forecasts, severe weather alerts, and interactive charts. Built with React and Chart.js, the dashboard focuses on performance and accessibility, with keyboard navigation and screen-reader support.',
    techStack: ['React', 'TypeScript', 'Chart.js', 'Tailwind CSS'],
    repoUrl: 'https://github.com/example/weather-dashboard',
    featured: false,
  },
  {
    slug: 'cli-data-processor',
    name: 'CLI Data Processor',
    summary:
      'A command-line tool for transforming and analyzing CSV datasets.',
    description:
      'CLI Data Processor is a Python tool that reads large CSV files, applies configurable transformations, and outputs summarized reports. It supports filtering, aggregation, and format conversion. The tool is designed for data analysts who need repeatable, scriptable workflows and includes comprehensive unit tests and documentation.',
    techStack: ['Python', 'Pandas', 'Click', 'Pytest'],
    featured: false,
  },
];
