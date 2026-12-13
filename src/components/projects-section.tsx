"use client";

import { motion } from "framer-motion";
import { ExternalLink, Zap, ShoppingCart, Target, Palette, Sparkles, MessageSquare, Shield, Languages, ChefHat, BookOpen, Video, Coins, Building2, Dumbbell, UtensilsCrossed, Smartphone, Ticket, QrCode, LayoutDashboard, MessagesSquare, ListChecks, Shirt, Flame } from "lucide-react";
import { BentoGrid, BentoCard } from "./magicui/bento-grid";
import { GradientText } from "./magicui/animated-text";
import { Badge } from "./ui/badge";
import { ComponentType } from "react";
import { LucideProps } from "lucide-react";

interface Project {
  title: string;
  description: string;
  longDescription: string;
  icon: ComponentType<LucideProps>;
  link: string;
  tags: string[];
  color: string;
  gradient: string;
  badge?: string;
}

const projects: Project[] = [
  {
    title: "OttoKit",
    description: "No-code AI automation platform",
    longDescription:
      "Formerly SureTriggers - Build intelligent automation workflows with AI-powered triggers and actions. Features an interactive canvas builder powered by ReactFlow v12, enabling teams to create complex workflows without code.",
    icon: Zap,
    link: "https://ottokit.com",
    tags: ["AI Automation", "React", "No-Code", "SaaS"],
    color: "#d2f059",
    gradient: "from-lime-400/20 to-green-600/20",
  },
  {
    title: "MultiStepForms",
    description: "Multi-step form builder for WordPress with payments and Google Sheets sync",
    longDescription:
      "The plugin I lead at AI Publish. Multi-Step Form mode with step validation, branching, review step, save and resume, popup mode, and Stripe/PayPal payment steps, plus 12 ready-made templates and 7 new input blocks. Google Sheets integration without Google's CASA review via Apps Script and Service Account modes, and a self-hosted Connect-with-Google OAuth flow. reCAPTCHA v3 and honeypot spam protection, retention controls, AI blocks for OpenAI, Claude and Mistral, and cache-aware publishing for WP Rocket, LiteSpeed and Cloudflare. Front-end bundle cut from ~117 KB to ~26 KB gzipped; 483 passing tests across v2.1 to v2.4.",
    icon: ListChecks,
    link: "https://multistepforms.com/",
    tags: ["WordPress", "PHP", "React", "Stripe/PayPal", "Google Sheets"],
    color: "#f97316",
    gradient: "from-lime-400/20 to-emerald-500/20",
    badge: "Current role",
  },
  {
    title: "Formgic",
    description: "Conversational and chat-style form plugin for WordPress",
    longDescription:
      "Premium React-powered WordPress plugin for chat-style conversational forms. A visual no-code flow builder lets you wire up nodes, media bubbles and 20+ input fields (names, emails, phone, dates, file uploads, ratings, signatures) with a live preview. Smart logic and dynamic branching guide each visitor down a personalised path, with conditional steps and lead capture built in. Developed at AI Publish alongside MultiStepForms, sharing the conversational engine, spam protection and AI blocks.",
    icon: MessagesSquare,
    link: "https://formgic.com/",
    tags: ["WordPress", "React", "Flow Builder", "Conversational UI"],
    color: "#f59e0b",
    gradient: "from-emerald-400/20 to-lime-300/20",
    badge: "Live",
  },
  {
    title: "Lord of Gyms",
    description: "Multi-branch gym management SaaS for cash-heavy fitness chains",
    longDescription:
      "Staff console for gym chains across Nepal and South Asia, where billing means recording and chasing cash payments rather than charging cards. Covers members, append-only memberships and payments, per-visit check-in and in-gym counts, class timetables with bookings and waitlists, invoices with frozen money columns, walk-in visitor log, and an HQ dashboard with branch drill-down and CSV export. Next.js 16 App Router with Server Actions validated by zod, Supabase Postgres with row-level security keyed on JWT claims as the tenant boundary, integer-paisa money, audit log on every mutation, and SMS/Viber reminders sent from Postgres via pg_net and pg_cron with gateway credentials in Vault. It also drives the gym door: ESP32 and ESP8266 readers I wrote the firmware for check RFID cards against the same database, and keep working from a cached list when the internet drops. Gym Tross is the staff app, LOG Fitness Nepal the members' app.",
    icon: LayoutDashboard,
    link: "https://app.lordofgyms.com/",
    tags: ["Next.js 16", "Supabase", "RLS", "ESP32", "SaaS"],
    color: "#8B9096",
    gradient: "from-emerald-600/20 to-emerald-300/20",
    badge: "Live",
  },
  {
    title: "LOG Fitness Nepal",
    description: "Members' app for a gym in Hetauda, published on the App Store",
    longDescription:
      "The member side of the Lord of Gyms platform, on the same Supabase project as the staff console and Gym Tross. Members sign in with their card number or phone and a six-digit PIN, see days left and their plan, request a renewal, check their attendance calendar, and scan the QR on the door screen to check in. Guests can browse plans and prices and book a visit without an account. English and Nepali, light and dark themes. Members never get direct write access to the database: every change goes through a Postgres RPC or Edge Function, and more than 500 tests cover the app.",
    icon: Smartphone,
    link: "https://apps.apple.com/in/app/log-fitness-nepal/id6832487768",
    tags: ["Flutter", "Supabase", "Riverpod", "Bilingual", "App Store"],
    color: "#8B9096",
    gradient: "from-emerald-500/20 to-teal-500/20",
    badge: "Live on App Store",
  },
  {
    title: "Gym Tross",
    description: "Flutter front-desk app for gym staff, published on the App Store",
    longDescription:
      "Mobile companion to the Lord of Gyms console, built for cash-heavy gym chains in Nepal and South Asia. Staff register members, sell plans, scan QR check-ins, record payments and renewals, log walk-in visitors and switch branches from the phone at the counter. Members have their own app, LOG Fitness Nepal. Runs directly against the shared Supabase project with row-level security as the tenant boundary, money stored as integer paisa, append-only financial history, and multi-table writes routed through Postgres RPCs. Riverpod, Freezed and go_router on the client, Firebase push notifications, and deep links for invite and recovery flows. Source on GitHub: D-Raj-Grg/logfitness_flutter.",
    icon: QrCode,
    link: "https://apps.apple.com/in/app/gym-tross/id6810993707",
    tags: ["Flutter", "Supabase", "RLS", "Riverpod", "App Store"],
    color: "#8B9096",
    gradient: "from-emerald-500/20 to-lime-400/20",
    badge: "Live on App Store",
  },
  {
    title: "GymTrack Pro",
    description: "Native iOS Workout Tracker, Published on App Store",
    longDescription:
      "Shipped iOS app built end-to-end with SwiftUI and SwiftData, featuring a companion Apple Watch app, home screen widgets, and Live Activities on the Dynamic Island. Deeply integrated with HealthKit, CloudKit sync, Siri & App Intents, and Spotlight. Includes structured splits (PPL, Upper/Lower, Bro, Full Body, Arnold), smart set/rep/RPE logging, 1RM estimation (Epley), progress charts via Swift Charts, calendar heatmap, streaks, and CSV export. Source on GitHub: D-Raj-Grg/gymtrackpromax.",
    icon: Dumbbell,
    link: "https://apps.apple.com/us/app/gym-track-pro-lifter-log/id6762596384",
    tags: ["SwiftUI", "SwiftData", "watchOS", "HealthKit", "App Store"],
    color: "#fb923c",
    gradient: "from-green-500/20 to-emerald-500/20",
    badge: "Live on App Store",
  },
  {
    title: "ExtraHelper",
    description: "Multi-tenant restaurant management SaaS",
    longDescription:
      "One system to run a restaurant end to end, replacing the usual stack of separate POS, KOT, kitchen-screen, inventory and reservation tools. Next.js App Router web app covering admin console, cashier POS, kitchen display and super-admin, built on Supabase Postgres where RLS keyed on the JWT tenant is the isolation boundary rather than app-level checks. Realtime drives KDS tickets, table states and 86'd items; Edge Functions handle payments, print jobs and scheduled reports. Cashier and waiter flows are offline-first with idempotency keys, currency/tax/receipts are per-tenant config rather than hardcoded, and every void, discount and refund is audited.",
    icon: UtensilsCrossed,
    link: "https://extra-helper.vercel.app/",
    tags: ["Next.js 16", "Supabase", "RLS", "Realtime", "SaaS"],
    color: "#3ecf8e",
    gradient: "from-emerald-500/20 to-teal-500/20",
    badge: "Live",
  },
  {
    title: "ExtraHelper Mobile",
    description: "Flutter staff app for the ExtraHelper platform, published on the App Store",
    longDescription:
      "Native iOS and Android staff client for ExtraHelper — waiter ordering, POS, kitchen display, inventory and owner dashboard — running against the same Supabase project as the web app. Riverpod for state, Drift/SQLite for the local cache and outbox that keeps service running through a dead connection, go_router for navigation, plus QR scanning and Bluetooth thermal printing. Business logic stays in Postgres and is called by both clients, so the till total can never drift from the kitchen ticket; permissions are fetched from the server rather than inferred from a role string, and queued writes carry idempotency keys minted at enqueue. Source on GitHub: D-Raj-Grg/ExtraHelper_App.",
    icon: Smartphone,
    link: "https://apps.apple.com/us/app/extra-helper/id6801365095",
    tags: ["Flutter", "Dart", "Riverpod", "Drift", "App Store"],
    color: "#54c5f8",
    gradient: "from-teal-500/20 to-emerald-400/20",
    badge: "Live on App Store",
  },
  {
    title: "Sigmize",
    description: "AI-powered A/B testing & optimization",
    longDescription:
      "Intelligent experimentation platform that uses machine learning to identify winning variations faster. Run AI-assisted experiments with automated statistical analysis and predictive insights for data-driven optimization.",
    icon: Target,
    link: "https://sigmize.com",
    tags: ["AI Testing", "ML Analytics", "Optimization"],
    color: "#005f5a",
    gradient: "from-emerald-600/20 to-emerald-300/20",
  },
  {
    title: "SureCart",
    description: "Modern checkout built with AI insights",
    longDescription:
      "Next-generation e-commerce platform built with Next.js 14. Leverages AI-driven analytics and smart payment optimization to deliver lightning-fast checkout experiences with intelligent cart abandonment recovery.",
    icon: ShoppingCart,
    link: "https://surecart.com",
    tags: ["Next.js", "AI Commerce", "Payments"],
    color: "#00824c",
    gradient: "from-emerald-500/20 to-green-600/20",
  },
  {
    title: "Astra Theme",
    description: "The world's most popular WordPress theme",
    longDescription:
      "Fast, lightweight & customizable WordPress theme trusted by 7M+ websites worldwide. Engineered with performance-first architecture, intelligent design systems, and seamless page builder integration for limitless customization.",
    icon: Palette,
    link: "https://wpastra.com",
    tags: ["WordPress", "Performance", "7M+ Active"],
    color: "#7143e3",
    gradient: "from-green-500/20 to-lime-500/20",
  },
  {
    title: "ChefMate",
    description: "AI Recipe Generator",
    longDescription:
      "Turn ingredients into delicious meals. An AI kitchen companion that generates personalized recipes from available ingredients, reducing food waste and making cooking accessible. Includes dietary customization, instant recipe generation, and PWA support for mobile access.",
    icon: ChefHat,
    link: "https://ai-recipe-generator-raj.vercel.app/",
    tags: ["AI/ML", "Next.js", "PWA", "Recipe Gen"],
    color: "#f97316",
    gradient: "from-green-500/20 to-teal-500/20",
  },
  {
    title: "NGLFS",
    description: "Anonymous Feedback, Zero Signup",
    longDescription:
      "Anonymous messaging platform that lets you receive honest feedback from friends without requiring them to sign up. Features a beautiful inbox interface with analytics dashboard, encrypted data storage, and hashed IP addresses for maximum privacy. 100% anonymous, ad-free experience with instant setup.",
    icon: Shield,
    link: "https://nglfs.vercel.app/",
    tags: ["Next.js", "Anonymous", "Privacy", "Analytics"],
    color: "#3b82f6",
    gradient: "from-emerald-500/20 to-green-700/20",
  },
  {
    title: "Study Buddy",
    description: "AI-Powered Study Companion",
    longDescription:
      "Study smarter, not harder. Transform educational content into interactive learning tools with AI-generated quizzes, smart flashcards with spaced repetition, and concept explanations with visual breakdowns and analogies for better understanding.",
    icon: BookOpen,
    link: "https://ai-study-buddy-raj.vercel.app/",
    tags: ["AI/ML", "Next.js", "TypeScript", "Education"],
    color: "#a855f7",
    gradient: "from-green-500/20 to-teal-300/20",
  },
  {
    title: "StakeDApp",
    description: "ERC-20 Token Staking Platform",
    longDescription:
      "Full-stack DeFi staking application where users stake STK tokens and earn RWD rewards per second using a gas-efficient Synthetix-style reward distribution pattern. Features three Solidity smart contracts (StakingToken, RewardToken, StakingPool) with ReentrancyGuard protection, deployed on Sepolia. Polished glass-card UI with real-time reward accrual, toast notifications with block explorer links, and responsive design.",
    icon: Coins,
    link: "https://staking-dapp-stk.vercel.app/",
    tags: ["Solidity", "Hardhat", "Wagmi v2", "Next.js 14"],
    color: "#38bdf8",
    gradient: "from-lime-400/20 to-green-700/20",
  },
  {
    title: "AI Chatbot Platform",
    description: "Next-Gen Conversational AI Experience",
    longDescription:
      "Advanced AI chatbot powered by OpenAI GPT-4o with real-time web search, multi-file handling (images, documents), and transparent reasoning display. Features beautiful responsive UI with dark/light themes, source citations, and seamless interactions. Built with Next.js 16, React 19, and shadcn/ui.",
    icon: MessageSquare,
    link: "https://raj-ai-chatbot.vercel.app/",
    tags: ["GPT-4o", "Web Search", "Next.js 16", "React 19"],
    color: "#10a37f",
    gradient: "from-emerald-500/20 to-emerald-300/20",
  },
  {
    title: "PropChain",
    description: "NFT Property Marketplace with Escrow & Yield",
    longDescription:
      "Decentralized property marketplace where users mint ERC-721 property NFTs, list them for sale, make escrow-backed offers, and earn passive PROP token yield. Four Solidity contracts (PropToken, PropertyNFT, PropertyMarketplace, PropertyYield) with 5% fee system, batch yield claiming, and full reentrancy protection. Deployed on Sepolia with 48 passing tests.",
    icon: Building2,
    link: "https://propchain-marketplace.vercel.app/",
    tags: ["Solidity", "OpenZeppelin", "Wagmi v2", "Next.js 14"],
    color: "#a855f7",
    gradient: "from-green-500/20 to-emerald-300/20",
  },
  {
    title: "Redeemic",
    description: "Turns AppSumo codes into Lemon Squeezy licenses",
    longDescription:
      "WordPress plugin bridging an impedance mismatch: AppSumo hands buyers redemption codes, and Lemon Squeezy has no endpoint that mints a license key directly. Redeemic validates a code, mints a single-use 100% discount locked to one variant, and returns a $0 checkout that asks for no card — LS issues the key when that checkout completes, and a webhook writes the order and key back onto the code row. Only code hashes are stored, so a stolen database is worthless; rows are claimed inside the UPDATE's WHERE clause so two simultaneous submits cannot both win. Ships a React admin SPA with batch generation and CSV export, per-code history, a failures-only activity feed, low-stock alerts, webhook health, and a daily sweep that recovers dropped deliveries.",
    icon: Ticket,
    link: "https://github.com/D-Raj-Grg/Redeemic",
    tags: ["WordPress", "PHP 8", "React", "Lemon Squeezy"],
    color: "#21759b",
    gradient: "from-green-600/20 to-emerald-400/20",
    badge: "v1.0.0",
  },
  {
    title: "LOG Fitness",
    description: "Brand and marketing site for Lord of Gyms & Fitness, Hetauda (lordofgyms.com)",
    longDescription:
      "Landing site for LOG, a premium gym and athletic streetwear brand at Kapur Complex, Hetauda, Nepal. Presents the brand identity and SVG-drawn monogram, the merchandise range, class offerings (strength, cardio, Zumba, dance) and supplements, and hosts the downloadable brand book and pitch deck. Built on a strict two-colour palette (Tar Road and Elegant Grey) with Next.js 16, Tailwind CSS v4, shadcn/ui and Magic UI animations. Tagline: Train hard. Wear it louder.",
    icon: Shirt,
    link: "https://lordofgyms.com/",
    tags: ["Next.js 16", "Tailwind v4", "Magic UI", "Branding"],
    color: "#8B9096",
    gradient: "from-slate-500/20 to-emerald-500/20",
    badge: "Live",
  },
  {
    title: "The Sekuwa Station",
    description: "Restaurant website for a Nepali sekuwa grill in Hetauda",
    longDescription:
      "Marketing site for The Sekuwa Station, a sekuwa (chargrilled skewered meat) restaurant near Omax Cinema at Buddha Chowk, Hetauda, Nepal's best-known street-food hub. Presents the brand, menu highlights and location so highway travellers and locals can find the grill before they arrive. Next.js 16 App Router with React 19 and Tailwind CSS v4, deployed on Vercel.",
    icon: Flame,
    link: "https://sekuwastation.com/",
    tags: ["Next.js 16", "React 19", "Tailwind v4", "Vercel"],
    color: "#ef4444",
    gradient: "from-green-500/20 to-lime-500/20",
    badge: "Live",
  },
  {
    title: "LinguaChat",
    description: "AI-Powered Language Learning",
    longDescription:
      "Master any language through conversation. An AI companion that enables users to practice real dialogue in 5+ languages, receive instant grammar corrections, and build confidence with adaptive difficulty scaling. Features scenario-based practice and comprehensive progress tracking.",
    icon: Languages,
    link: "https://ai-language-learning-raj.vercel.app/",
    tags: ["OpenAI", "Next.js", "TypeScript", "5+ Languages"],
    color: "#3b82f6",
    gradient: "from-emerald-500/20 to-lime-300/20",
  },
  {
    title: "PDF Q&A AI SaaS",
    description: "Your PDF Documents, Now Interactive",
    longDescription:
      "Upload any PDF and ask questions in natural language. Powered by Claude AI for intelligent, contextual understanding. Get instant, accurate answers with source citations in under 5 seconds. Perfect for research, studying, and professional document analysis with 100% private & secure processing.",
    icon: Sparkles,
    link: "https://pdf-qna-ai-saas.vercel.app/",
    tags: ["Claude AI", "Next.js", "RAG", "10MB Max"],
    color: "#8b5cf6",
    gradient: "from-green-600/20 to-teal-400/20",
  },
  {
    title: "ReatorAI",
    description: "AI-Powered Content Creation Platform",
    longDescription:
      "Streamline your content creation workflow with AI. ReatorAI transforms viral video research from 60 minutes to 10 minutes. Features outlier detection for 2x+ better performing videos, channel watchlist organization, and AI-powered script generation using 9 hook formats and 7 storytelling frameworks. Perfect for YouTube Shorts, TikTok, and Instagram Reels creators.",
    icon: Video,
    link: "https://reatorai.vercel.app/",
    tags: ["AI", "Next.js", "Content Creation", "Video Analytics"],
    color: "#f59e0b",
    gradient: "from-emerald-500/20 to-green-500/20",
    badge: "On-going",
  },
];

export function ProjectsSection() {
  return (
    <section id="projects" className="py-20 relative">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <GradientText>Featured Projects</GradientText>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Transforming ideas into powerful digital experiences. Here are some
            of the impactful projects I&apos;ve contributed to.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <BentoGrid className="max-w-7xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={index === 0 || project.title === "Lord of Gyms" || project.title === "StakeDApp" || project.title === "PropChain" ? "md:col-span-2" : ""}
            >
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="block h-full"
              >
                <BentoCard
                  className="h-full group cursor-pointer"
                  background={
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-50`}
                    />
                  }
                >
                  <div className="flex flex-col h-full">
                    {/* Icon with Brand Color */}
                    <div
                      className="mb-4 w-14 h-14 rounded-xl flex items-center justify-center"
                      style={{
                        backgroundColor: `${project.color}20`,
                      }}
                    >
                      <project.icon
                        className="w-7 h-7"
                        style={{ color: project.color }}
                      />
                    </div>

                    {/* Title */}
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-2xl font-bold text-foreground group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-brand group-hover:to-brand-2 transition-all">
                        {project.title}
                      </h3>
                      {project.badge && (
                        <Badge className="bg-primary/15 text-primary border-primary/30 text-xs px-2 py-0.5">
                          {project.badge}
                        </Badge>
                      )}
                    </div>

                    {/* Description */}
                    <p className="text-foreground/80 mb-3 font-medium text-base">
                      {project.description}
                    </p>

                    {/* Long Description */}
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-3 leading-relaxed">
                      {project.longDescription}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tags.map((tag) => (
                        <Badge
                          key={tag}
                          variant="outline"
                          className="border-foreground/20 text-foreground/80 hover:bg-foreground/10 text-xs"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    {/* Link */}
                    <div className="mt-auto inline-flex items-center gap-2 text-sm font-medium text-primary group-hover:text-primary/80 transition-colors">
                      <span>Visit Project</span>
                      <ExternalLink className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </div>
                  </div>
                </BentoCard>
              </a>
            </motion.div>
          ))}
        </BentoGrid>

        {/* Additional Stats or CTA */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <p className="text-muted-foreground mb-6">
            Interested in collaborating on the next big thing?
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-brand to-brand-2 hover:brightness-110 text-primary-foreground font-semibold rounded-full transition-all hover:scale-105"
          >
            Let&apos;s Work Together
          </a>
        </motion.div>
      </div>
    </section>
  );
}
