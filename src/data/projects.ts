import type { Project } from '../types';

export const projectsFixture: Project[] = [
  {
    slug: 'nebula-pipeline',
    name: 'Nebula Event Pipeline',
    description:
      'A fault-tolerant, horizontally scalable event stream processor built for high-volume SaaS workloads.',
    technologies: ['TypeScript', 'Node.js', 'Kafka', 'PostgreSQL', 'Redis', 'Docker'],
    githubUrl: 'https://github.com/arivera/nebula-pipeline',
    demoUrl: 'https://nebula-pipeline.demo.example.com',
    thumbnailUrl: '/projects/nebula-pipeline.jpg',
  },
  {
    slug: 'horizon-dashboard',
    name: 'Horizon Analytics Dashboard',
    description:
      'Real-time business intelligence dashboard with collaborative reporting and drill-down analytics.',
    technologies: ['React', 'TypeScript', 'D3.js', 'GraphQL', 'Node.js'],
    githubUrl: 'https://github.com/arivera/horizon-dashboard',
    demoUrl: 'https://horizon-dashboard.demo.example.com',
    thumbnailUrl: '/projects/horizon-dashboard.jpg',
  },
  {
    slug: 'vault-keeper',
    name: 'Vault Keeper',
    description:
      'A developer-friendly secrets management CLI and API for small teams adopting security best practices.',
    technologies: ['Go', 'BadgerDB', 'gRPC', 'CLI'],
    githubUrl: 'https://github.com/arivera/vault-keeper',
    thumbnailUrl: '/projects/vault-keeper.jpg',
  },
  {
    slug: 'greenlight-deploy',
    name: 'Greenlight Deploy',
    description:
      'Deployment guardrails service that enforces progressive rollouts and automated rollback policies.',
    technologies: ['TypeScript', 'Kubernetes', 'Terraform', 'GitHub Actions'],
    githubUrl: 'https://github.com/arivera/greenlight-deploy',
    thumbnailUrl: '/projects/greenlight-deploy.jpg',
  },
  {
    slug: 'chain-notify',
    name: 'ChainNotify',
    description:
      'Open-source webhook gateway for blockchain events, supporting EVM-compatible chains.',
    technologies: ['Rust', 'WebSocket', 'Ethereum', 'PostgreSQL'],
    githubUrl: 'https://github.com/arivera/chain-notify',
    demoUrl: 'https://chainnotify.demo.example.com',
    thumbnailUrl: '/projects/chain-notify.jpg',
  },
];
