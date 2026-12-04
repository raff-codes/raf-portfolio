import type { Project } from './types';

export const projects: Project[] = [
  {
    title: "SAM v2 - Lush",
    description:
      "Lush's in-store staff platform for stock, orders, deliveries, wastage and stocktakes, used by about 2.2k store staff a month across 7+ countries. Created and architected it: Next.js PWA, an Expo app for store tablets and payment terminals, and a GraphQL gateway over 13 subgraphs. Its local-first sync engine cut catalogue load by about 99%.",
    link: "https://lush.com",
    tags: ["Next.js", "React Native", "Expo", "GraphQL", "Hono", "IndexedDB", "SQLite", "GCP"],
    image: "/projects/sam.png",
  },
  {
    title: "Control Centre & Shared Auth - Lush",
    description:
      "Remote control plane for Lush staff apps: forces updates, switches on maintenance mode and manages PIN quick-login on shared store devices. Comes with an OAuth/OIDC + PKCE SDK and one sign-in across every Lush app on a store Android device (Kotlin).",
    tags: ["Hono", "Next.js", "Expo", "Kotlin", "OAuth / PKCE", "PostgreSQL"],
  },
  {
    title: "poly-lexis",
    description:
      "Open-source i18n CLI and TypeScript library, 13k+ npm downloads a year. Translates with Claude, DeepL or Google, giving the model each string's context (app, screen, neighbouring strings). Also reviews existing translations, validates missing keys in CI and generates type-safe keys. Used in production across Lush apps.",
    github: "https://github.com/raff-codes/poly-lexis",
    link: "https://www.npmjs.com/package/poly-lexis",
    tags: ["TypeScript", "Node.js", "Claude API", "DeepL API", "CLI", "package"],
  },
  {
    title: "Wedsite.ai",
    description:
      "Co-founded SaaS (2024–2026): multi-tenant wedding-website builder with a drag-and-drop editor, custom domains, RSVPs, a Stripe gift registry and 14 languages. Its AI assistant, WedBot, is a GPT-4o agent that edits sites and guest lists through tool calls, with per-plan token metering. Now closed.",
    tags: ["Next.js", "tRPC", "PostgreSQL", "Drizzle ORM", "BullMQ", "Stripe", "OpenAI"],
  },
  {
    title: "Plate",
    description:
      "Offline-first training and nutrition app with its own remote MCP server, secured with OAuth, so Claude can read training history and plan sessions. Includes conflict-free sync and a Bluetooth smart-scale driver.",
    tags: ["Expo", "React Native", "Cloudflare Workers", "Hono", "D1", "MCP", "Clerk"],
  },
  {
    title: "Life in the UK",
    description:
      "Live study app for the Life in the UK citizenship test — a faithful 24-question mock exam drawn from a 408-question bank, plus a review mode that turns past mistakes into the next study session.",
    link: "https://uk.rafaelmendes.co.uk",
    tags: ["React", "TypeScript", "Hono", "Cloudflare Workers", "D1", "Clerk"],
  },
  {
    title: "Peleton Racer",
    description:
      "Open-source 3D cycling game for the Peloton tablet. A Kotlin native module streams live power and cadence into a physics-based race against AI rivals.",
    tags: ["React Native", "Expo", "React Three Fiber", "Kotlin"],
  },
  {
    title: "Wake Rower",
    description:
      "Android app that pairs with a MERACH rower over Bluetooth (FTMS, read-only), records each workout to an on-device SQLite database, and renders progress as a journey along hand-traced river routes drawn with Skia. Fully offline — no accounts, no sync.",
    tags: ["React Native", "Expo", "TypeScript", "BLE / FTMS", "SQLite", "Drizzle ORM", "Skia"],
  },
  {
    title: "GraphQL Query Toolkit",
    description:
      "Open-source npm package providing a tRPC-like developer experience for GraphQL — type-safe cache invalidation, multi-endpoint support, React Query integration, and CLI-driven code generation.",
    github: "https://github.com/raff-codes/graphql-query-toolkit",
    tags: ["GraphQL", "TypeScript", "React Query", "GraphQL CodeGen", "package"],
  },
  {
    title: "React Focus Point",
    description:
      "Published npm package — a React component for dynamic focal point positioning on responsive images, using CSS object-fit with interactive coordinate selection.",
    github: "https://github.com/raff-codes/react-focus-point",
    tags: ["React", "TypeScript", "Tailwind CSS", "package"],
  },
  {
    title: "Lush AI",
    description:
      "AI Powered chatbot able to advice and answer questions on any Lush Product, built for customers and staff training.",
    link: "https://lush.com",
    tags: ["Typescript", "Bun", "Vectors", "AI"],
  },
  {
    title: "Lush Chat Order Tracking System",
    description:
      "Backend to connect front-end chatbot with Lush's internal systems to track orders and customer queries.",
    link: "https://lush.com",
    tags: ["Typescript", "Express.js", "GraphQL", "AWS"],
  },
  {
    title: "Lush.com - Redirector Edge Worker",
    description:
      "Backoffice & Cloud worker to manage redirects. Edge Redirection, Bulk upload, url validation for uniqueness, valid response, etc",
    link: "https://lush.com",
    tags: ["React.js", "Next.js", "Apollo", "Chakra UI", "Auth0"],
  },
  {
    title: "Video Template Library",
    description:
      "Built for a Video Marketing Company, to share in-house built templates across the company effectively.",
    link: "https://library.rafaelmendes.co.uk/",
    tags: [
      "Typescript",
      "Next.js",
      "TRPC",
      "Prisma",
      "NextAuth",
      "Cloudinary",
      "Chakra UI",
      "Google Drive Api",
    ],
    image: "/projects/video-library.jpg",
  },
  {
    title: "See other Projects",
    description: "See other projects I was involved with...",
    link: "https://github.com/raff-codes",
    tags: [],
  },
];
