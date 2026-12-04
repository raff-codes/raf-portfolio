import type { ExperienceItem } from './types';

export const experience: ExperienceItem[] = [
  {
    id: 0,
    role: "Senior Full Stack Engineer (House Lead)",
    company: "LUSH Digital",
    period: "2023 - Present",
    description:
      "House Lead for a 9-person team (5 engineers, 3 QA, product) building the store and business apps used by Lush staff in 10+ countries across Europe, North America and Asia-Pacific.",
    responsibilities: [
      "Created and architected the store stock-management platform (stock ledger, stocktakes, deliveries, wastage, ordering): a Turborepo monorepo with a Next.js PWA, an Expo/React Native app for store tablets and payment terminals, and a Hono + GraphQL gateway over 13 subgraphs. Used by about 2.2k store staff a month in 7+ countries, in 20 languages.",
      "Cut product-catalogue queries by about 99% and gateway timeouts from 453 to 2 with a local-first sync engine (IndexedDB on web, SQLite on native).",
      "Cut pod memory by about 40% by fixing a live-update (SSE) proxy memory leak that was killing Kubernetes pods, and traced production timeouts to GCP Cloud NAT port exhaustion (up to 812k dropped packets in 8 hours).",
      "Created the platform behind Lush's staff portals (spa, booking, parties, loyalty), with a control service that forces app updates and switches on maintenance mode across Lush apps, plus a real-time notification service (GraphQL subscriptions over WebSocket/SSE).",
      "Built shared identity and device infrastructure: an OAuth/OIDC + PKCE SDK, one sign-in across apps on store Android devices (Kotlin), and Expo native modules for Adyen terminals and a fleet of about 254 tablets.",
      "Run the team's delivery (triage, code reviews, release and QA process, device fleet) and use product analytics to steer rebuilds, surfacing issues such as a 7.4s page load in Japan.",
    ],
  },
  {
    id: 1,
    role: "Full Stack Developer",
    company: "LUSH Digital",
    period: "2022 - 2023",
    description:
      "Main engineer on Lush's original store stock-management app (stock ledger, stocktakes, deliveries, wastage, ordering), and its top contributor from 2022 to 2026.",
    responsibilities: [
      "Built the web app (Next.js) and created its Expo/React Native companion app for store devices.",
      "Built internal tools for e-commerce and customer service: a gift-box and fulfilment-site admin, the lush.com redirect tool, and a Zendesk chat order-tracking service.",
      "Established Jest/React Testing Library patterns and mentored junior developers on React.",
    ],
  },
  {
    id: 2,
    role: "Technical Product & Engineering Manager",
    company: "Selected Group",
    period: "2019 - 2022",
    description:
      "Led up to 15 engineers across an 11-product portfolio. Introduced code sprints, code reviews and Shape Up.",
    responsibilities: [
      "Took over a stagnant consumer app, rebuilt the engineering team, and shipped resident-facing tools that increased user activity by 420%.",
      "Architected a cross-platform integration that drove a 285% increase in B2B sales.",
      "Built and trained a UI/UX design function from scratch.",
      "Ran customer discovery interviews and turned pain points into prioritised engineering roadmaps.",
    ],
  },
  {
    id: 3,
    role: "Technical Business Development Manager",
    company: "Diliviri.com",
    period: "2018 - 2019",
    description:
      "Led the engineers building fleet dispatching software for food and retail companies, and signed 25+ businesses at launch.",
    responsibilities: [
      "Moved the company from physical logistics to a pure-software product, improving driver efficiency by 45%.",
    ],
  },
];
