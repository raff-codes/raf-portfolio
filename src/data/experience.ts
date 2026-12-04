import type { ExperienceItem } from './types';

export const experience: ExperienceItem[] = [
  {
    id: 0,
    role: "Senior Full Stack Engineer (House Lead)",
    company: "LUSH Digital",
    period: "2023 - Present",
    description:
      "House Lead for a 9-person team (5 engineers, 3 QA, product) owning about 15 in-store, warehouse and customer-service apps used by Lush staff worldwide.",
    responsibilities: [
      "Created and architected SAM v2: a Turborepo monorepo with a Next.js PWA, an Expo/React Native app for store tablets and payment terminals, and a Hono + GraphQL gateway federating 13 subgraphs. Used by about 2.2k store staff a month across 7+ countries, in 20 languages.",
      "Designed and shipped a local-first sync engine (IndexedDB on web, SQLite on native) that cut product-catalogue queries by about 99% and gateway timeouts from 453 to 2.",
      "Traced production timeouts to GCP Cloud NAT port exhaustion (up to 812k dropped packets in 8 hours), and fixed a live-update (SSE) proxy memory leak that was killing Kubernetes pods. Pod memory fell by about 40%.",
      "Created the platform for Lush's staff portals (Spa, Booking, Parties, Club loyalty) and Control Centre, which forces app updates, switches on maintenance mode and manages PIN quick-login across Lush apps.",
      "Built shared identity and device infrastructure: an OAuth/OIDC + PKCE SDK, one sign-in across apps on store Android devices (Kotlin), and Expo native modules for Adyen terminals and a fleet of about 254 tablets.",
      "Created a real-time notification service (GraphQL subscriptions over WebSocket/SSE), and replaced code copied between platforms with published packages for GraphQL, monitoring and tooling.",
      "Run the team's delivery: triage, code reviews, the release and QA process, and device-fleet management, supported by AI-assisted reporting built on Linear and GitLab data.",
    ],
  },
  {
    id: 1,
    role: "Full Stack Developer",
    company: "LUSH Digital",
    period: "2022 - 2023",
    description:
      "Main engineer on SAM, the stock, stocktake, delivery, wastage and ordering app used by Lush stores. Top contributor from 2022 to 2026.",
    responsibilities: [
      "Built SAM v1 (Next.js) and created its Expo/React Native companion app.",
      "Created Box Brain, the admin for gift-box sizes, availability and fulfilment sites.",
      "Built the lush.com Redirect Tool and the Zendesk chat order-tracking service.",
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
