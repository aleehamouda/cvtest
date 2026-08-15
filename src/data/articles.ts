import type { Article } from '../types';

export const articlesFixture: Article[] = [
  {
    slug: 'building-resilient-microservices',
    title: 'Building Resilient Microservices Without the Chaos',
    excerpt:
      'Patterns and practical lessons learned while keeping a growing service mesh reliable under load.',
    body: `# Building Resilient Microservices Without the Chaos

Microservices promise scalability and team autonomy, but they also introduce failure modes that are easy to underestimate. In this article, I share the patterns that helped our platform stay resilient while we grew from a handful of services to more than eighty.

## Start with clear boundaries

The most expensive mistake is splitting services too early. We spent our first year refactoring boundaries that reflected organizational politics instead of business capabilities. Domain-driven design bounded contexts became our north star.

## Design for failure

Every network call will fail eventually. We adopted circuit breakers, bulkheads, and retries with jitter. More importantly, we made partial degradation a first-class scenario rather than a panic mode.

## Observable systems

If you cannot ask a question of your system in production, you cannot operate it. We standardized on structured logs, distributed traces, and service-level objectives before we needed them at scale.

## Conclusion

Resilience is not a feature you add at the end. It is a property that emerges from deliberate constraints, observability, and a culture that treats incidents as learning opportunities.
`,
    tags: ['backend', 'devops'],
    date: '2024-02-15',
    readingTime: 8,
  },
  {
    slug: 'typescript-performance-tips',
    title: 'TypeScript Performance Tips for Large Codebases',
    excerpt:
      'Small configuration and coding changes that dramatically improved our build and editor experience.',
    body: `# TypeScript Performance Tips for Large Codebases

As our monorepo crossed one million lines of TypeScript, compile times and editor responsiveness started to suffer. Here are the changes that had the biggest impact.

## Project references

Splitting the codebase into project references reduced incremental build times by an order of magnitude. The upfront configuration effort paid for itself within a sprint.

## Avoid excessive generic inference

Deeply nested conditional types and recursive generics look elegant, but they can explode type-checking time. We added lint rules to catch the most expensive patterns during code review.

## Bundle less during development

We moved from a single tsconfig to per-package configurations and isolated type-checking from bundling. This kept the feedback loop tight even as the codebase grew.

## Conclusion

Performance work in TypeScript is rarely about one big rewrite. It is a series of small, measurable constraints that preserve productivity as the team scales.
`,
    tags: ['frontend', 'backend'],
    date: '2024-05-08',
    readingTime: 6,
  },
  {
    slug: 'ai-assisted-code-review',
    title: 'AI-Assisted Code Review: A Practical Workflow',
    excerpt:
      'How we integrated large language models into our review process without sacrificing human judgment.',
    body: `# AI-Assisted Code Review: A Practical Workflow

Generative AI can be a powerful ally for code review, but only when it is placed at the right points in the workflow. This is the process that worked for our team.

## Automated first pass

We use static analysis and AI summaries to flag potential issues before a human reviewer opens the pull request. This reduces noise and lets reviewers focus on architecture and intent.

## Human-in-the-loop decisions

AI suggestions are treated as comments, not approvals. Every recommendation must be reviewed, accepted, or dismissed by a team member with context.

## Continuous refinement

We measure which suggestions are accepted and which are ignored. That feedback loop improves both the model prompts and our internal guidelines.

## Conclusion

AI is a tool that amplifies good review culture. It cannot replace judgment, but it can free engineers to focus on the decisions that matter most.
`,
    tags: ['ai', 'frontend', 'backend'],
    date: '2024-08-21',
    readingTime: 7,
  },
  {
    slug: 'securing-cicd-pipelines',
    title: 'Securing CI/CD Pipelines from the Inside Out',
    excerpt:
      'A defense-in-depth approach to protecting build systems, secrets, and artifact supply chains.',
    body: `# Securing CI/CD Pipelines from the Inside Out

CI/CD pipelines are high-value targets. They hold secrets, execute privileged code, and produce artifacts that run in production. This article covers how we hardened ours.

## Least privilege runners

We moved away from long-lived build agents with broad permissions. Ephemeral runners scoped per repository reduced blast radius significantly.

## Secret management

Secrets are injected at runtime by a dedicated vault integration. They never live in repository variables, logs, or pipeline caches.

## Artifact provenance

We sign container images and generate software bills of materials. Verifying provenance before deployment gives us confidence in our supply chain.

## Conclusion

Security in CI/CD is a layered discipline. Technical controls matter, but so do clear ownership, audit logging, and a culture of safe defaults.
`,
    tags: ['devops', 'cybersecurity'],
    date: '2024-11-03',
    readingTime: 9,
  },
  {
    slug: 'blockchain-webhooks-done-right',
    title: 'Blockchain Webhooks Done Right',
    excerpt:
      'Lessons from building a reliable webhook gateway for EVM-compatible chains at scale.',
    body: `# Blockchain Webhooks Done Right

Reliable webhooks for blockchain events sound straightforward until you account for re-orgs, node latency, and idempotency. Here is what we learned.

## Event indexing strategy

We built an indexing layer that tracks block confirmations per subscription. Clients can choose their confirmation threshold based on risk tolerance.

## Idempotency and retries

Every webhook delivery is idempotent. We retry with exponential backoff and expose delivery logs so consumers can reconcile missed events.

## Decoupled architecture

The node connector, event processor, and delivery service are separate deployable units. This lets us upgrade nodes without affecting delivery guarantees.

## Conclusion

Blockchain webhooks demand the same engineering rigor as any mission-critical messaging system: durability, observability, and graceful degradation.
`,
    tags: ['blockchain', 'backend'],
    date: '2025-01-12',
    readingTime: 7,
  },
];
