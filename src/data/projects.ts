import {
  Zap,
  ShoppingCart,
  Target,
  Palette,
  Sparkles,
  MessageSquare,
  Shield,
  Languages,
  ChefHat,
  BookOpen,
  Video,
  Coins,
  Building2,
  Dumbbell,
  UtensilsCrossed,
  Smartphone,
  Ticket,
  QrCode,
  LayoutDashboard,
  MessagesSquare,
  ListChecks,
  Shirt,
  Flame,
  type LucideProps,
} from "lucide-react";
import type { ComponentType } from "react";

export type ProjectCategory =
  | "mobile"
  | "web"
  | "wordpress"
  | "ai"
  | "web3";

export type FilterTab = "featured" | "all" | ProjectCategory;

export interface ProjectLink {
  label: string;
  url: string;
  kind: "live" | "appstore" | "github";
}

export interface ProjectScreenshot {
  src: string;
  caption: string;
}

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  description: string;
  longDescription: string;
  highlights: string[];
  metrics?: string[];
  icon: ComponentType<LucideProps>;
  iconSrc?: string;
  tags: string[];
  links: ProjectLink[];
  primaryUrl: string;
  urlLabel: string;
  frame: "iphone" | "safari";
  /** Use "poster" for App Store marketing graphics that already include a phone frame & headline. */
  presentation?: "iphone" | "poster";
  screenshots?: ProjectScreenshot[];
  color: string;
  gradient: string;
  badge?: string;
  featured?: boolean;
  relatedIds?: string[];
}

export interface CategoryMeta {
  id: FilterTab;
  label: string;
}

export const CATEGORY_TABS: CategoryMeta[] = [
  { id: "featured", label: "Featured" },
  { id: "mobile", label: "Mobile Apps" },
  { id: "web", label: "Web & SaaS" },
  { id: "wordpress", label: "WordPress" },
  { id: "ai", label: "AI & Tools" },
  { id: "web3", label: "Web3" },
  { id: "all", label: "All Projects" },
];

export const CATEGORY_LABELS: Record<ProjectCategory, string> = {
  mobile: "Mobile App",
  web: "Web & SaaS",
  wordpress: "WordPress",
  ai: "AI & Tool",
  web3: "Web3",
};

export const projects: Project[] = [
  // ── Flagship / Work & SaaS ──────────────────────────────────────────
  {
    id: "lord-of-gyms",
    title: "Lord of Gyms",
    category: "web",
    description: "Multi-branch gym management SaaS for cash-heavy fitness chains",
    longDescription:
      "Staff console for gym chains across Nepal and South Asia, where billing means recording and chasing cash payments rather than charging cards. Covers members, append-only memberships and payments, per-visit check-in and in-gym counts, class timetables with bookings and waitlists, invoices with frozen money columns, walk-in visitor log, and an HQ dashboard with branch drill-down and CSV export. Next.js 16 App Router with Server Actions validated by zod, Supabase Postgres with row-level security keyed on JWT claims as the tenant boundary, integer-paisa money, audit log on every mutation, and SMS/Viber reminders sent from Postgres via pg_net and pg_cron with gateway credentials in Vault. It also drives the gym door: ESP32 and ESP8266 readers I wrote the firmware for check RFID cards against the same database, and keep working from a cached list when the internet drops. Gym Tross is the staff app, LOG Fitness Nepal the members' app.",
    highlights: [
      "Supabase Postgres RLS keyed on JWT claims with integer-paisa money and append-only payment history",
      "Custom ESP32/ESP8266 firmware for RFID door readers with offline cached fallback",
      "Automated SMS & Viber reminders scheduled directly from Postgres via pg_net and pg_cron",
      "Unified backend powering both Gym Tross (staff app) and LOG Fitness Nepal (member app)",
    ],
    metrics: ["Next.js 16", "Supabase RLS", "ESP32 RFID"],
    icon: LayoutDashboard,
    tags: ["Next.js 16", "Supabase", "RLS", "ESP32", "SaaS"],
    links: [
      { label: "Open Console", url: "https://app.lordofgyms.com/", kind: "live" },
    ],
    primaryUrl: "https://app.lordofgyms.com/",
    urlLabel: "app.lordofgyms.com",
    frame: "safari",
    screenshots: [
      { src: "/projects/web/lord-of-gyms.jpg", caption: "Lord of Gyms console" },
    ],
    color: "#10b981",
    gradient: "from-emerald-600/15 to-teal-400/15",
    badge: "Live",
    featured: true,
    relatedIds: ["gym-tross", "log-fitness-nepal", "log-fitness"],
  },
  {
    id: "log-fitness-nepal",
    title: "LOG Fitness Nepal",
    category: "mobile",
    description: "Members' app for a gym in Hetauda, published on the App Store",
    longDescription:
      "The member side of the Lord of Gyms platform, on the same Supabase project as the staff console and Gym Tross. Members sign in with their card number or phone and a six-digit PIN, see days left and their plan, request a renewal, check their attendance calendar, and scan the QR on the door screen to check in. Guests can browse plans and prices and book a visit without an account. English and Nepali, light and dark themes. Members never get direct write access to the database: every change goes through a Postgres RPC or Edge Function, and more than 500 tests cover the app.",
    highlights: [
      "Bilingual English & Nepali UI with light and dark theme support",
      "PIN sign-in, plan countdown, renewal requests, attendance calendar, and door QR check-in",
      "Guest browsing and visit booking without requiring an account",
      "Zero direct DB writes — all mutations routed via Postgres RPCs or Edge Functions",
    ],
    metrics: ["500+ tests", "EN / NE", "App Store"],
    icon: Smartphone,
    iconSrc: "/projects/log-fitness-nepal/icon.png",
    tags: ["Flutter", "Supabase", "Riverpod", "Bilingual", "App Store"],
    links: [
      {
        label: "App Store",
        url: "https://apps.apple.com/in/app/log-fitness-nepal/id6832487768",
        kind: "appstore",
      },
    ],
    primaryUrl: "https://apps.apple.com/in/app/log-fitness-nepal/id6832487768",
    urlLabel: "apps.apple.com/log-fitness-nepal",
    frame: "iphone",
    presentation: "poster",
    screenshots: [
      { src: "/projects/log-fitness-nepal/1.png", caption: "Guest Home" },
      { src: "/projects/log-fitness-nepal/2.png", caption: "Member Home" },
      { src: "/projects/log-fitness-nepal/3.png", caption: "Attendance" },
      { src: "/projects/log-fitness-nepal/4.png", caption: "Nepali Mode" },
    ],
    color: "#10b981",
    gradient: "from-emerald-500/15 to-teal-500/15",
    badge: "App Store",
    featured: true,
    relatedIds: ["lord-of-gyms", "gym-tross", "log-fitness"],
  },
  {
    id: "gym-tross",
    title: "Gym Tross",
    category: "mobile",
    description: "Flutter front-desk app for gym staff, published on the App Store",
    longDescription:
      "Mobile companion to the Lord of Gyms console, built for cash-heavy gym chains in Nepal and South Asia. Staff register members, sell plans, scan QR check-ins, record payments and renewals, log walk-in visitors and switch branches from the phone at the counter. Members have their own app, LOG Fitness Nepal. Runs directly against the shared Supabase project with row-level security as the tenant boundary, money stored as integer paisa, append-only financial history, and multi-table writes routed through Postgres RPCs. Riverpod, Freezed and go_router on the client, Firebase push notifications, and deep links for invite and recovery flows.",
    highlights: [
      "Counter workflow: register members, sell plans, scan QR check-ins, record renewals",
      "Walk-in visitor logging and multi-branch switching from a single phone",
      "Riverpod, Freezed, go_router, Firebase push notifications, and deep links",
      "Append-only financial ledger with multi-table writes inside Postgres RPCs",
    ],
    metrics: ["Flutter", "Supabase RLS", "App Store"],
    icon: QrCode,
    iconSrc: "/projects/gym-tross/icon.png",
    tags: ["Flutter", "Supabase", "RLS", "Riverpod", "App Store"],
    links: [
      {
        label: "App Store",
        url: "https://apps.apple.com/in/app/gym-tross/id6810993707",
        kind: "appstore",
      },
      {
        label: "GitHub",
        url: "https://github.com/D-Raj-Grg/logfitness_flutter",
        kind: "github",
      },
    ],
    primaryUrl: "https://apps.apple.com/in/app/gym-tross/id6810993707",
    urlLabel: "apps.apple.com/gym-tross",
    frame: "iphone",
    screenshots: [
      { src: "/projects/gym-tross/1.png", caption: "Members" },
      { src: "/projects/gym-tross/2.png", caption: "Visitors" },
      { src: "/projects/gym-tross/3.png", caption: "Walk-in Log" },
      { src: "/projects/gym-tross/4.png", caption: "Collections" },
    ],
    color: "#16a34a",
    gradient: "from-emerald-500/15 to-lime-400/15",
    badge: "App Store",
    featured: true,
    relatedIds: ["lord-of-gyms", "log-fitness-nepal", "log-fitness"],
  },
  {
    id: "gymtrack-pro",
    title: "GymTrack Pro",
    category: "mobile",
    description: "Native iOS & Apple Watch workout tracker on the App Store",
    longDescription:
      "Shipped iOS app built end-to-end with SwiftUI and SwiftData, featuring a companion Apple Watch app, home screen widgets, and Live Activities on the Dynamic Island. Deeply integrated with HealthKit, CloudKit sync, Siri & App Intents, and Spotlight. Includes structured splits (PPL, Upper/Lower, Bro, Full Body, Arnold), smart set/rep/RPE logging, 1RM estimation (Epley), progress charts via Swift Charts, calendar heatmap, streaks, and CSV export.",
    highlights: [
      "Companion Apple Watch app, home screen widgets, and Dynamic Island Live Activities",
      "Deep Apple ecosystem integration: HealthKit, CloudKit sync, Siri/App Intents & Spotlight",
      "Structured splits (PPL, Upper/Lower, Arnold, Full Body), RPE logging & Epley 1RM",
      "Swift Charts progress analytics, calendar heatmaps, streaks, and CSV export",
    ],
    metrics: ["SwiftUI", "watchOS", "App Store"],
    icon: Dumbbell,
    iconSrc: "/projects/gymtrack-pro/icon.png",
    tags: ["SwiftUI", "SwiftData", "watchOS", "HealthKit", "App Store"],
    links: [
      {
        label: "App Store",
        url: "https://apps.apple.com/us/app/gym-track-pro-lifter-log/id6762596384",
        kind: "appstore",
      },
      {
        label: "GitHub",
        url: "https://github.com/D-Raj-Grg/gymtrackpromax",
        kind: "github",
      },
    ],
    primaryUrl: "https://apps.apple.com/us/app/gym-track-pro-lifter-log/id6762596384",
    urlLabel: "apps.apple.com/gymtrack-pro",
    frame: "iphone",
    presentation: "poster",
    screenshots: [
      { src: "/projects/gymtrack-pro/1.png", caption: "Overview" },
      { src: "/projects/gymtrack-pro/2.png", caption: "Workout Log" },
      { src: "/projects/gymtrack-pro/3.png", caption: "Progress" },
      { src: "/projects/gymtrack-pro/4.png", caption: "Analytics" },
    ],
    color: "#f97316",
    gradient: "from-orange-500/15 to-emerald-500/15",
    badge: "App Store",
    featured: true,
  },
  {
    id: "extrahelper",
    title: "ExtraHelper",
    category: "web",
    description: "Multi-tenant restaurant management SaaS",
    longDescription:
      "One system to run a restaurant end to end, replacing the usual stack of separate POS, KOT, kitchen-screen, inventory and reservation tools. Next.js App Router web app covering admin console, cashier POS, kitchen display and super-admin, built on Supabase Postgres where RLS keyed on the JWT tenant is the isolation boundary rather than app-level checks. Realtime drives KDS tickets, table states and 86'd items; Edge Functions handle payments, print jobs and scheduled reports. Cashier and waiter flows are offline-first with idempotency keys, currency/tax/receipts are per-tenant config rather than hardcoded, and every void, discount and refund is audited.",
    highlights: [
      "Unified POS, KOT, kitchen display (KDS), inventory, and reservation platform",
      "JWT tenant-scoped Supabase RLS with Realtime table states and KDS tickets",
      "Offline-first cashier and waiter flows backed by idempotency keys",
      "Full audit trail on every void, discount, and refund with per-tenant config",
    ],
    metrics: ["Next.js 16", "Realtime KDS", "Offline-first"],
    icon: UtensilsCrossed,
    tags: ["Next.js 16", "Supabase", "RLS", "Realtime", "SaaS"],
    links: [
      { label: "Live App", url: "https://extra-helper.vercel.app/", kind: "live" },
    ],
    primaryUrl: "https://extra-helper.vercel.app/",
    urlLabel: "extra-helper.vercel.app",
    frame: "safari",
    screenshots: [
      { src: "/projects/web/extrahelper.jpg", caption: "ExtraHelper web platform" },
    ],
    color: "#059669",
    gradient: "from-emerald-500/15 to-teal-500/15",
    badge: "Live",
    featured: true,
    relatedIds: ["extrahelper-mobile"],
  },
  {
    id: "extrahelper-mobile",
    title: "ExtraHelper Mobile",
    category: "mobile",
    description: "Flutter staff app for ExtraHelper, published on the App Store",
    longDescription:
      "Native iOS and Android staff client for ExtraHelper — waiter ordering, POS, kitchen display, inventory and owner dashboard — running against the same Supabase project as the web app. Riverpod for state, Drift/SQLite for the local cache and outbox that keeps service running through a dead connection, go_router for navigation, plus QR scanning and Bluetooth thermal printing. Business logic stays in Postgres and is called by both clients, so the till total can never drift from the kitchen ticket; permissions are fetched from the server rather than inferred from a role string, and queued writes carry idempotency keys minted at enqueue.",
    highlights: [
      "Drift/SQLite local cache & outbox keeps floor service running offline",
      "QR scanning and Bluetooth thermal receipt/KOT printing",
      "Shared Postgres business logic guarantees till totals match kitchen tickets",
      "Server-fetched permissions and idempotency keys minted at enqueue",
    ],
    metrics: ["Offline Outbox", "BT Printing", "App Store"],
    icon: Smartphone,
    iconSrc: "/projects/extrahelper-mobile/icon.png",
    tags: ["Flutter", "Dart", "Riverpod", "Drift", "App Store"],
    links: [
      {
        label: "App Store",
        url: "https://apps.apple.com/us/app/extra-helper/id6801365095",
        kind: "appstore",
      },
      {
        label: "GitHub",
        url: "https://github.com/D-Raj-Grg/ExtraHelper_App",
        kind: "github",
      },
    ],
    primaryUrl: "https://apps.apple.com/us/app/extra-helper/id6801365095",
    urlLabel: "apps.apple.com/extra-helper",
    frame: "iphone",
    presentation: "poster",
    screenshots: [
      { src: "/projects/extrahelper-mobile/1.png", caption: "Tables" },
      { src: "/projects/extrahelper-mobile/2.png", caption: "New Order" },
      { src: "/projects/extrahelper-mobile/3.png", caption: "Order Items" },
      { src: "/projects/extrahelper-mobile/4.png", caption: "Checkout" },
    ],
    color: "#0ea5e9",
    gradient: "from-sky-500/15 to-emerald-400/15",
    badge: "App Store",
    featured: true,
    relatedIds: ["extrahelper"],
  },

  // ── WordPress ────────────────────────────────────────────────────────
  {
    id: "multistepforms",
    title: "MultiStepForms",
    category: "wordpress",
    description: "Multi-step form builder for WordPress with payments & Sheets sync",
    longDescription:
      "The plugin I led at AI Publish. Multi-Step Form mode with step validation, branching, review step, save and resume, popup mode, and Stripe/PayPal payment steps, plus 12 ready-made templates and 7 new input blocks. Google Sheets integration without Google's CASA review via Apps Script and Service Account modes, and a self-hosted Connect-with-Google OAuth flow. reCAPTCHA v3 and honeypot spam protection, retention controls, AI blocks for OpenAI, Claude and Mistral, and cache-aware publishing for WP Rocket, LiteSpeed and Cloudflare. Front-end bundle cut from ~117 KB to ~26 KB gzipped; 483 passing tests across v2.1 to v2.4.",
    highlights: [
      "Cut front-end JS bundle from ~117 KB to ~26 KB gzipped and CSS from 47 KB to 19 KB",
      "Shipped v2.1–v2.4 with 483 passing tests, 12 ready-made templates, and 7 new blocks",
      "Google Sheets sync without CASA review via Apps Script, Service Account, and OAuth",
      "Cache-aware publishing for WP Rocket, LiteSpeed, and Cloudflare + AI blocks",
    ],
    metrics: ["~117→26 KB", "483 tests", "v2.1–v2.4"],
    icon: ListChecks,
    tags: ["WordPress", "PHP", "React", "Stripe/PayPal", "Google Sheets"],
    links: [{ label: "Visit Site", url: "https://multistepforms.com/", kind: "live" }],
    primaryUrl: "https://multistepforms.com/",
    urlLabel: "multistepforms.com",
    frame: "safari",
    color: "#f97316",
    gradient: "from-lime-400/15 to-emerald-500/15",
    badge: "Live",
    featured: true,
    relatedIds: ["formgic"],
  },
  {
    id: "formgic",
    title: "Formgic",
    category: "wordpress",
    description: "Conversational and chat-style form plugin for WordPress",
    longDescription:
      "Premium React-powered WordPress plugin for chat-style conversational forms. A visual no-code flow builder lets you wire up nodes, media bubbles and 20+ input fields (names, emails, phone, dates, file uploads, ratings, signatures) with a live preview. Smart logic and dynamic branching guide each visitor down a personalised path, with conditional steps and lead capture built in. Developed at AI Publish alongside MultiStepForms, sharing the conversational engine, spam protection and AI blocks.",
    highlights: [
      "Visual no-code flow builder with nodes, media bubbles, and live preview",
      "20+ input fields including file uploads, ratings, dates, and signatures",
      "Smart dynamic branching with conditional steps and lead capture",
      "Shared conversational engine, spam protection, and AI blocks with MultiStepForms",
    ],
    metrics: ["20+ fields", "Flow builder", "React + WP"],
    icon: MessagesSquare,
    tags: ["WordPress", "React", "Flow Builder", "Conversational UI"],
    links: [{ label: "Visit Site", url: "https://formgic.com/", kind: "live" }],
    primaryUrl: "https://formgic.com/",
    urlLabel: "formgic.com",
    frame: "safari",
    screenshots: [
      { src: "/projects/web/formgic.jpg", caption: "Formgic website" },
    ],
    color: "#f59e0b",
    gradient: "from-emerald-400/15 to-amber-300/15",
    badge: "Live",
    relatedIds: ["multistepforms"],
  },
  {
    id: "astra-theme",
    title: "Astra Theme",
    category: "wordpress",
    description: "The world's most popular WordPress theme",
    longDescription:
      "Fast, lightweight & customizable WordPress theme trusted by 7M+ websites worldwide. Engineered with performance-first architecture, intelligent design systems, and seamless page builder integration for limitless customization.",
    highlights: [
      "Core contributor during Brainstorm Force tenure",
      "Fixed critical rendering bugs affecting 500K+ active websites",
      "Developed custom Gutenberg blocks with improved editor UX",
    ],
    metrics: ["7M+ active", "500K+ fixes"],
    icon: Palette,
    tags: ["WordPress", "Performance", "7M+ Active"],
    links: [{ label: "Visit Site", url: "https://wpastra.com", kind: "live" }],
    primaryUrl: "https://wpastra.com",
    urlLabel: "wpastra.com",
    frame: "safari",
    screenshots: [
      { src: "/projects/web/astra-theme.jpg", caption: "Astra Theme" },
    ],
    color: "#7143e3",
    gradient: "from-violet-500/15 to-emerald-500/15",
    featured: true,
  },
  {
    id: "redeemic",
    title: "Redeemic",
    category: "wordpress",
    description: "Turns AppSumo codes into Lemon Squeezy licenses",
    longDescription:
      "WordPress plugin bridging an impedance mismatch: AppSumo hands buyers redemption codes, and Lemon Squeezy has no endpoint that mints a license key directly. Redeemic validates a code, mints a single-use 100% discount locked to one variant, and returns a $0 checkout that asks for no card — LS issues the key when that checkout completes, and a webhook writes the order and key back onto the code row. Only code hashes are stored, so a stolen database is worthless; rows are claimed inside the UPDATE's WHERE clause so two simultaneous submits cannot both win. Ships a React admin SPA with batch generation and CSV export, per-code history, a failures-only activity feed, low-stock alerts, webhook health, and a daily sweep that recovers dropped deliveries.",
    highlights: [
      "Stores only code hashes and uses atomic WHERE-clause updates to prevent race conditions",
      "Mints single-use $0 cardless Lemon Squeezy checkouts to trigger license key issuance",
      "React admin SPA with batch generation, CSV export, low-stock alerts & daily sweep",
    ],
    metrics: ["PHP 8 + React", "Atomic claim", "v1.0.0"],
    icon: Ticket,
    tags: ["WordPress", "PHP 8", "React", "Lemon Squeezy"],
    links: [
      { label: "GitHub", url: "https://github.com/D-Raj-Grg/Redeemic", kind: "github" },
    ],
    primaryUrl: "https://github.com/D-Raj-Grg/Redeemic",
    urlLabel: "github.com/D-Raj-Grg/Redeemic",
    frame: "safari",
    screenshots: [
      { src: "/projects/web/redeemic.png", caption: "Redeemic repository" },
    ],
    color: "#21759b",
    gradient: "from-sky-600/15 to-emerald-400/15",
    badge: "v1.0.0",
  },

  // ── Web & SaaS ───────────────────────────────────────────────────────
  {
    id: "ottokit",
    title: "OttoKit",
    category: "web",
    description: "No-code AI automation platform",
    longDescription:
      "Formerly SureTriggers - Build intelligent automation workflows with AI-powered triggers and actions. Features an interactive canvas builder powered by ReactFlow v12, enabling teams to create complex workflows without code.",
    highlights: [
      "Led React to Next.js 14 migration — 60% faster load times and 40% higher retention",
      "Architected interactive canvas workflow builder using ReactFlow v12 for 10,000+ users",
      "Built responsive onboarding flows growing Week-1 active users by 30%",
    ],
    metrics: ["60% faster", "91% retention", "10K+ users"],
    icon: Zap,
    tags: ["AI Automation", "React", "No-Code", "SaaS"],
    links: [{ label: "Visit Site", url: "https://ottokit.com", kind: "live" }],
    primaryUrl: "https://ottokit.com",
    urlLabel: "ottokit.com",
    frame: "safari",
    color: "#84cc16",
    gradient: "from-lime-400/15 to-emerald-500/15",
    featured: true,
  },
  {
    id: "surecart",
    title: "SureCart",
    category: "web",
    description: "Modern checkout built with AI insights",
    longDescription:
      "Next-generation e-commerce platform built with Next.js 14. Leverages AI-driven analytics and smart payment optimization to deliver lightning-fast checkout experiences with intelligent cart abandonment recovery.",
    highlights: [
      "Next.js 14 checkout interface designed for speed and conversion",
      "AI-driven analytics and smart payment optimization flows",
    ],
    metrics: ["Next.js 14", "AI Commerce"],
    icon: ShoppingCart,
    tags: ["Next.js", "AI Commerce", "Payments"],
    links: [{ label: "Visit Site", url: "https://surecart.com", kind: "live" }],
    primaryUrl: "https://surecart.com",
    urlLabel: "surecart.com",
    frame: "safari",
    screenshots: [
      { src: "/projects/web/surecart.jpg", caption: "SureCart" },
    ],
    color: "#00824c",
    gradient: "from-emerald-500/15 to-green-600/15",
  },
  {
    id: "sigmize",
    title: "Sigmize",
    category: "web",
    description: "AI-powered A/B testing & optimization",
    longDescription:
      "Intelligent experimentation platform that uses machine learning to identify winning variations faster. Run AI-assisted experiments with automated statistical analysis and predictive insights for data-driven optimization.",
    highlights: [
      "Experimentation UI for automated statistical analysis and predictive insights",
      "Built as part of the Brainstorm Force SaaS product suite",
    ],
    metrics: ["A/B Testing", "ML Analytics"],
    icon: Target,
    tags: ["AI Testing", "ML Analytics", "Optimization"],
    links: [{ label: "Visit Site", url: "https://sigmize.com", kind: "live" }],
    primaryUrl: "https://sigmize.com",
    urlLabel: "sigmize.com",
    frame: "safari",
    screenshots: [
      { src: "/projects/web/sigmize.jpg", caption: "Sigmize" },
    ],
    color: "#0d9488",
    gradient: "from-teal-500/15 to-emerald-400/15",
  },
  {
    id: "log-fitness",
    title: "LOG Fitness",
    category: "web",
    description: "Brand and marketing site for Lord of Gyms & Fitness, Hetauda",
    longDescription:
      "Landing site for LOG, a premium gym and athletic streetwear brand at Kapur Complex, Hetauda, Nepal. Presents the brand identity and SVG-drawn monogram, the merchandise range, class offerings (strength, cardio, Zumba, dance) and supplements, and hosts the downloadable brand book and pitch deck. Built on a strict two-colour palette (Tar Road and Elegant Grey) with Next.js 16, Tailwind CSS v4, shadcn/ui and Magic UI animations. Tagline: Train hard. Wear it louder.",
    highlights: [
      "Custom SVG-drawn monogram, brand book & pitch deck downloads",
      "Strict two-colour identity (Tar Road & Elegant Grey) on Next.js 16 + Tailwind v4",
    ],
    metrics: ["Next.js 16", "Branding"],
    icon: Shirt,
    tags: ["Next.js 16", "Tailwind v4", "Magic UI", "Branding"],
    links: [{ label: "Visit Site", url: "https://lordofgyms.com/", kind: "live" }],
    primaryUrl: "https://lordofgyms.com/",
    urlLabel: "lordofgyms.com",
    frame: "safari",
    screenshots: [
      { src: "/projects/web/log-fitness.jpg", caption: "LOG Fitness brand site" },
    ],
    color: "#64748b",
    gradient: "from-slate-500/15 to-emerald-500/15",
    badge: "Live",
    relatedIds: ["lord-of-gyms", "gym-tross", "log-fitness-nepal"],
  },
  {
    id: "sekuwa-station",
    title: "The Sekuwa Station",
    category: "web",
    description: "Restaurant website for a Nepali sekuwa grill in Hetauda",
    longDescription:
      "Marketing site for The Sekuwa Station, a sekuwa (chargrilled skewered meat) restaurant near Omax Cinema at Buddha Chowk, Hetauda, Nepal's best-known street-food hub. Presents the brand, menu highlights and location so highway travellers and locals can find the grill before they arrive. Next.js 16 App Router with React 19 and Tailwind CSS v4, deployed on Vercel.",
    highlights: [
      "Fast Next.js 16 App Router marketing site with menu highlights and directions",
      "Tailored for local diners and highway travellers in Hetauda",
    ],
    metrics: ["Next.js 16", "React 19"],
    icon: Flame,
    tags: ["Next.js 16", "React 19", "Tailwind v4", "Vercel"],
    links: [{ label: "Visit Site", url: "https://sekuwastation.com/", kind: "live" }],
    primaryUrl: "https://sekuwastation.com/",
    urlLabel: "sekuwastation.com",
    frame: "safari",
    color: "#ef4444",
    gradient: "from-red-500/15 to-amber-400/15",
    badge: "Live",
  },

  // ── AI & Tools ───────────────────────────────────────────────────────
  {
    id: "ai-chatbot",
    title: "AI Chatbot Platform",
    category: "ai",
    description: "Next-gen conversational AI powered by GPT-4o",
    longDescription:
      "Advanced AI chatbot powered by OpenAI GPT-4o with real-time web search, multi-file handling (images, documents), and transparent reasoning display. Features beautiful responsive UI with dark/light themes, source citations, and seamless interactions. Built with Next.js 16, React 19, and shadcn/ui.",
    highlights: [
      "Real-time web search with inline source citations",
      "Multi-file uploads (images & documents) and transparent reasoning display",
    ],
    metrics: ["GPT-4o", "Web Search"],
    icon: MessageSquare,
    tags: ["GPT-4o", "Web Search", "Next.js 16", "React 19"],
    links: [{ label: "Open App", url: "https://raj-ai-chatbot.vercel.app/", kind: "live" }],
    primaryUrl: "https://raj-ai-chatbot.vercel.app/",
    urlLabel: "raj-ai-chatbot.vercel.app",
    frame: "safari",
    screenshots: [
      { src: "/projects/web/ai-chatbot.jpg", caption: "AI Chatbot Platform" },
    ],
    color: "#10a37f",
    gradient: "from-emerald-500/15 to-teal-400/15",
  },
  {
    id: "pdf-qna",
    title: "PDF Q&A AI SaaS",
    category: "ai",
    description: "Upload PDFs and ask questions with Claude AI",
    longDescription:
      "Upload any PDF and ask questions in natural language. Powered by Claude AI for intelligent, contextual understanding. Get instant, accurate answers with source citations in under 5 seconds. Perfect for research, studying, and professional document analysis with 100% private & secure processing.",
    highlights: [
      "RAG pipeline powered by Claude AI with source citations in under 5 seconds",
      "Supports private document analysis up to 10 MB per PDF",
    ],
    metrics: ["Claude RAG", "<5s answers"],
    icon: Sparkles,
    tags: ["Claude AI", "Next.js", "RAG", "10MB Max"],
    links: [{ label: "Open App", url: "https://pdf-qna-ai-saas.vercel.app/", kind: "live" }],
    primaryUrl: "https://pdf-qna-ai-saas.vercel.app/",
    urlLabel: "pdf-qna-ai-saas.vercel.app",
    frame: "safari",
    screenshots: [
      { src: "/projects/web/pdf-qna.jpg", caption: "PDF Q&A AI SaaS" },
    ],
    color: "#8b5cf6",
    gradient: "from-violet-500/15 to-emerald-400/15",
  },
  {
    id: "reatorai",
    title: "ReatorAI",
    category: "ai",
    description: "AI-powered content creation & viral video research",
    longDescription:
      "Streamline your content creation workflow with AI. ReatorAI transforms viral video research from 60 minutes to 10 minutes. Features outlier detection for 2x+ better performing videos, channel watchlist organization, and AI-powered script generation using 9 hook formats and 7 storytelling frameworks. Perfect for YouTube Shorts, TikTok, and Instagram Reels creators.",
    highlights: [
      "Cuts viral video research from 60 minutes down to ~10 minutes",
      "Outlier detection, channel watchlists, 9 hook formats & 7 storytelling frameworks",
    ],
    metrics: ["60→10 min", "9 hooks"],
    icon: Video,
    tags: ["AI", "Next.js", "Content Creation", "Video Analytics"],
    links: [{ label: "Open App", url: "https://reatorai.vercel.app/", kind: "live" }],
    primaryUrl: "https://reatorai.vercel.app/",
    urlLabel: "reatorai.vercel.app",
    frame: "safari",
    screenshots: [
      { src: "/projects/web/reatorai.jpg", caption: "ReatorAI" },
    ],
    color: "#f59e0b",
    gradient: "from-amber-500/15 to-emerald-500/15",
    badge: "On-going",
  },
  {
    id: "chefmate",
    title: "ChefMate",
    category: "ai",
    description: "AI recipe generator from available ingredients",
    longDescription:
      "Turn ingredients into delicious meals. An AI kitchen companion that generates personalized recipes from available ingredients, reducing food waste and making cooking accessible. Includes dietary customization, instant recipe generation, and PWA support for mobile access.",
    highlights: [
      "Generates tailored recipes from pantry ingredients with dietary filters",
      "Installable PWA for mobile kitchen use",
    ],
    metrics: ["PWA", "AI Recipes"],
    icon: ChefHat,
    tags: ["AI/ML", "Next.js", "PWA", "Recipe Gen"],
    links: [{ label: "Open App", url: "https://ai-recipe-generator-raj.vercel.app/", kind: "live" }],
    primaryUrl: "https://ai-recipe-generator-raj.vercel.app/",
    urlLabel: "ai-recipe-generator-raj.vercel.app",
    frame: "safari",
    screenshots: [
      { src: "/projects/web/chefmate.jpg", caption: "ChefMate" },
    ],
    color: "#f97316",
    gradient: "from-orange-500/15 to-teal-500/15",
  },
  {
    id: "nglfs",
    title: "NGLFS",
    category: "ai",
    description: "Anonymous feedback inbox with zero signup",
    longDescription:
      "Anonymous messaging platform that lets you receive honest feedback from friends without requiring them to sign up. Features a beautiful inbox interface with analytics dashboard, encrypted data storage, and hashed IP addresses for maximum privacy. 100% anonymous, ad-free experience with instant setup.",
    highlights: [
      "Encrypted storage and hashed IP addresses for strong sender privacy",
      "Zero-signup messaging flow with analytics inbox dashboard",
    ],
    metrics: ["Privacy-first", "No signup"],
    icon: Shield,
    tags: ["Next.js", "Anonymous", "Privacy", "Analytics"],
    links: [{ label: "Open App", url: "https://nglfs.vercel.app/", kind: "live" }],
    primaryUrl: "https://nglfs.vercel.app/",
    urlLabel: "nglfs.vercel.app",
    frame: "safari",
    screenshots: [
      { src: "/projects/web/nglfs.jpg", caption: "NGLFS" },
    ],
    color: "#3b82f6",
    gradient: "from-blue-500/15 to-emerald-500/15",
  },
  {
    id: "study-buddy",
    title: "Study Buddy",
    category: "ai",
    description: "AI quizzes, flashcards & visual concept explanations",
    longDescription:
      "Study smarter, not harder. Transform educational content into interactive learning tools with AI-generated quizzes, smart flashcards with spaced repetition, and concept explanations with visual breakdowns and analogies for better understanding.",
    highlights: [
      "Spaced-repetition flashcards and instant AI quiz generation",
      "Visual breakdowns and analogies for complex topics",
    ],
    metrics: ["Flashcards", "AI Quizzes"],
    icon: BookOpen,
    tags: ["AI/ML", "Next.js", "TypeScript", "Education"],
    links: [{ label: "Open App", url: "https://ai-study-buddy-raj.vercel.app/", kind: "live" }],
    primaryUrl: "https://ai-study-buddy-raj.vercel.app/",
    urlLabel: "ai-study-buddy-raj.vercel.app",
    frame: "safari",
    color: "#a855f7",
    gradient: "from-purple-500/15 to-teal-300/15",
  },
  {
    id: "linguachat",
    title: "LinguaChat",
    category: "ai",
    description: "AI conversational language learning companion",
    longDescription:
      "Master any language through conversation. An AI companion that enables users to practice real dialogue in 5+ languages, receive instant grammar corrections, and build confidence with adaptive difficulty scaling. Features scenario-based practice and comprehensive progress tracking.",
    highlights: [
      "Real-time dialogue practice in 5+ languages with instant grammar fixes",
      "Scenario-based practice and adaptive difficulty scaling",
    ],
    metrics: ["5+ languages", "OpenAI"],
    icon: Languages,
    tags: ["OpenAI", "Next.js", "TypeScript", "5+ Languages"],
    links: [{ label: "Open App", url: "https://ai-language-learning-raj.vercel.app/", kind: "live" }],
    primaryUrl: "https://ai-language-learning-raj.vercel.app/",
    urlLabel: "ai-language-learning-raj.vercel.app",
    frame: "safari",
    screenshots: [
      { src: "/projects/web/linguachat.jpg", caption: "LinguaChat" },
    ],
    color: "#3b82f6",
    gradient: "from-blue-500/15 to-lime-300/15",
  },

  // ── Web3 ─────────────────────────────────────────────────────────────
  {
    id: "stakedapp",
    title: "StakeDApp",
    category: "web3",
    description: "ERC-20 token staking with per-second rewards",
    longDescription:
      "Full-stack DeFi staking application where users stake STK tokens and earn RWD rewards per second using a gas-efficient Synthetix-style reward distribution pattern. Features three Solidity smart contracts (StakingToken, RewardToken, StakingPool) with ReentrancyGuard protection, deployed on Sepolia. Polished glass-card UI with real-time reward accrual, toast notifications with block explorer links, and responsive design.",
    highlights: [
      "Three Solidity contracts using a gas-efficient Synthetix-style reward pattern",
      "Protected with ReentrancyGuard and deployed on Sepolia testnet",
      "Real-time reward accrual UI with Wagmi v2 and block explorer links",
    ],
    metrics: ["3 contracts", "Sepolia"],
    icon: Coins,
    tags: ["Solidity", "Hardhat", "Wagmi v2", "Next.js 14"],
    links: [{ label: "Open DApp", url: "https://staking-dapp-stk.vercel.app/", kind: "live" }],
    primaryUrl: "https://staking-dapp-stk.vercel.app/",
    urlLabel: "staking-dapp-stk.vercel.app",
    frame: "safari",
    screenshots: [
      { src: "/projects/web/stakedapp.jpg", caption: "StakeDApp" },
    ],
    color: "#0284c7",
    gradient: "from-sky-500/15 to-emerald-500/15",
  },
  {
    id: "propchain",
    title: "PropChain",
    category: "web3",
    description: "NFT property marketplace with escrow & passive yield",
    longDescription:
      "Decentralized property marketplace where users mint ERC-721 property NFTs, list them for sale, make escrow-backed offers, and earn passive PROP token yield. Four Solidity contracts (PropToken, PropertyNFT, PropertyMarketplace, PropertyYield) with 5% fee system, batch yield claiming, and full reentrancy protection. Deployed on Sepolia with 48 passing tests.",
    highlights: [
      "Four Solidity contracts: PropToken, PropertyNFT, PropertyMarketplace & PropertyYield",
      "Escrow-backed offers, 5% fee system, batch yield claiming & reentrancy guards",
      "Deployed on Sepolia with 48 passing smart-contract tests",
    ],
    metrics: ["4 contracts", "48 tests", "Sepolia"],
    icon: Building2,
    tags: ["Solidity", "OpenZeppelin", "Wagmi v2", "Next.js 14"],
    links: [{ label: "Open DApp", url: "https://propchain-marketplace.vercel.app/", kind: "live" }],
    primaryUrl: "https://propchain-marketplace.vercel.app/",
    urlLabel: "propchain-marketplace.vercel.app",
    frame: "safari",
    screenshots: [
      { src: "/projects/web/propchain.jpg", caption: "PropChain" },
    ],
    color: "#9333ea",
    gradient: "from-purple-500/15 to-emerald-400/15",
  },
];

export function getProjectById(id: string): Project | undefined {
  return projects.find((p) => p.id === id);
}
