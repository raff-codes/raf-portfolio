import type { ExperienceItem } from './types';

export const experience: ExperienceItem[] = [
  {
    id: 0,
    role: "Senior Full Stack Engineer (House Lead)",
    company: "Lush Digital",
    period: "2023 - Present",
    description:
      "House Lead for a 9-person team (5 engineers, 3 QA, product) building the store and business apps used by Lush staff in 10+ countries across Europe, North America and Asia-Pacific.",
    responsibilities: [
      "Created and architected the store stock-management platform (stock ledger, stocktakes, deliveries, wastage, ordering), the successor to the first-generation stock app I led: a Turborepo with a Next.js PWA, an Expo/React Native app for store tablets and payment terminals, and a Hono + GraphQL gateway in front of 13 existing backend subgraphs. Used by about 2.2k store staff a month in 7+ countries, in 20 languages. Its local-first sync engine cut product-catalogue queries by about 99% and gateway-timeout errors by over 90%.",
      "Run delivery for the team: triage, code reviews, the release and QA process and the store-device fleet, using product analytics to set rebuild priorities (it surfaced a 7.4s page load in Japan and a sign-in bug that sent Japanese and German users to English).",
      "Gave store staff one sign-in across every Lush app on a shared Android device: one internal app holds the session and serves it to the others (encrypted Kotlin ContentProvider), backed by an OAuth/OIDC + PKCE SDK. Designed and built PIN quick-login on top, so staff switch user on a shared tablet with a PIN, secured by device tokens, signed device proofs, encrypted PINs and revocation rules.",
      "Created the platform behind Lush's booking and customer-care tools, on which the team builds the portals for spa treatments and bookings, events, parties and Lush Club loyalty, plus an Android app for running events. Built a control service that forces app updates and switches on maintenance mode across Lush apps, and a real-time notification service.",
      "Ended out-of-memory pod restarts and cut pod memory by about 40% by fixing a live-update (SSE) proxy memory leak, and traced production timeouts to GCP Cloud NAT port exhaustion (up to 812k dropped packets in 8 hours).",
    ],
  },
  {
    id: 1,
    role: "Full Stack Developer",
    company: "Lush Digital",
    period: "2022 - 2023",
    description:
      "Main engineer on Lush's first-generation store stock-management app (stock ledger, stocktakes, deliveries, wastage, ordering), and its top contributor after promotion.",
    responsibilities: [
      "Built the web app (Next.js) and created its Expo/React Native companion app for store devices.",
      "Built internal tools for e-commerce and customer service: a gift-box and fulfilment-site admin, the lush.com redirect tool, a Zendesk chat order-tracking service and a RAG product-questions chatbot.",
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
