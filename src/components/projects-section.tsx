"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ExternalLink,
  Github,
  Layers,
  Smartphone,
  Watch,
} from "lucide-react";
import {
  CATEGORY_LABELS,
  CATEGORY_TABS,
  getProjectById,
  projects,
  type FilterTab,
  type Project,
  type ProjectLink,
} from "@/data/projects";
import { GradientText } from "./magicui/animated-text";
import { DevicePreview } from "./project-visual";
import { ProjectModal } from "./project-modal";
import { Badge } from "./ui/badge";
import { cn } from "@/lib/utils";

function SmallLinkIcon({ kind }: { kind: ProjectLink["kind"] }) {
  if (kind === "github") return <Github className="h-3.5 w-3.5" />;
  if (kind === "appstore") return <Smartphone className="h-3.5 w-3.5" />;
  return <ExternalLink className="h-3.5 w-3.5" />;
}

function getTabCount(tab: FilterTab): number {
  if (tab === "all") return projects.length;
  if (tab === "featured") return projects.filter((p) => p.featured).length;
  return projects.filter((p) => p.category === tab).length;
}

/* ── Flagship Ecosystem Showcase ────────────────────────────────────── */

function LordOfGymsEcosystem({
  onSelect,
}: {
  onSelect: (project: Project) => void;
}) {
  const web = getProjectById("lord-of-gyms")!;
  const staff = getProjectById("gym-tross")!;
  const member = getProjectById("log-fitness-nepal")!;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="relative overflow-hidden rounded-2xl border border-border bg-card/85 p-5 shadow-sm backdrop-blur-sm sm:p-8"
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-emerald-500/[0.06] via-transparent to-teal-500/[0.06]" />

      <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        {/* Copy */}
        <div className="lg:col-span-5">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <Badge
              variant="outline"
              className="border-primary/30 bg-primary/10 text-primary"
            >
              <Layers className="mr-1 h-3 w-3" />
              Platform Ecosystem · 3 Apps
            </Badge>
            <Badge variant="secondary" className="text-xs">
              Live · App Store
            </Badge>
          </div>

          <h3 className="mb-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Lord of Gyms
          </h3>
          <p className="mb-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            One multi-branch gym platform spanning a Next.js 16 staff console,
            two shipped App Store Flutter apps, and custom ESP32/ESP8266 RFID
            door-reader firmware — all sharing a single Supabase Postgres backend
            with JWT-scoped RLS and integer-paisa accounting.
          </p>

          <div className="mb-5 flex flex-wrap gap-1.5">
            {["Next.js 16", "Flutter", "Supabase RLS", "ESP32 RFID", "500+ tests"].map(
              (chip) => (
                <span
                  key={chip}
                  className="rounded-md border border-border bg-background/80 px-2.5 py-1 text-xs font-medium text-foreground/85"
                >
                  {chip}
                </span>
              )
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { project: web, label: "Web Console" },
              { project: staff, label: "Gym Tross (Staff)" },
              { project: member, label: "LOG Fitness (Members)" },
            ].map(({ project, label }) => (
              <button
                key={project.id}
                type="button"
                onClick={() => onSelect(project)}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3.5 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-primary/50 hover:bg-primary/5 hover:text-primary"
              >
                <span>{label}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            ))}
          </div>
        </div>

        {/* Multi-device visual */}
        <div className="lg:col-span-7">
          <div className="relative flex flex-col items-center gap-4 sm:block sm:pb-8 sm:pt-4">
            {/* Web console behind */}
            <button
              type="button"
              onClick={() => onSelect(web)}
              className="group block w-full text-left transition-transform duration-300 hover:-translate-y-1 sm:w-[82%]"
              aria-label="Inspect Lord of Gyms web console"
            >
              <DevicePreview project={web} compact />
            </button>

            {/* Two mobile apps */}
            <div className="flex w-full justify-center gap-4 sm:pointer-events-none sm:absolute sm:bottom-0 sm:right-0 sm:w-auto sm:justify-end sm:gap-3">
              <button
                type="button"
                onClick={() => onSelect(staff)}
                className="pointer-events-auto w-[132px] transition-transform duration-300 hover:-translate-y-2 sm:w-[138px] lg:w-[152px]"
                aria-label="Inspect Gym Tross staff app"
              >
                <DevicePreview project={staff} compact />
                <span className="mt-1.5 block text-center text-[11px] font-medium text-muted-foreground">
                  Gym Tross
                </span>
              </button>
              <button
                type="button"
                onClick={() => onSelect(member)}
                className="pointer-events-auto w-[132px] transition-transform duration-300 hover:-translate-y-2 sm:-mt-6 sm:w-[138px] lg:w-[152px]"
                aria-label="Inspect LOG Fitness Nepal member app"
              >
                <DevicePreview project={member} compact />
                <span className="mt-1.5 block text-center text-[11px] font-medium text-muted-foreground">
                  LOG Fitness Nepal
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function ExtraHelperEcosystem({
  onSelect,
}: {
  onSelect: (project: Project) => void;
}) {
  const web = getProjectById("extrahelper")!;
  const mobile = getProjectById("extrahelper-mobile")!;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.08 }}
      className="relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card/85 p-5 shadow-sm backdrop-blur-sm sm:p-6"
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-emerald-500/[0.05] via-transparent to-sky-500/[0.05]" />

      <div className="relative z-10 flex h-full flex-col">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <Badge
            variant="outline"
            className="border-primary/30 bg-primary/10 text-primary"
          >
            <Layers className="mr-1 h-3 w-3" />
            Web + Mobile Ecosystem
          </Badge>
          <Badge variant="secondary" className="text-xs">
            Live · App Store
          </Badge>
        </div>

        <h3 className="mb-1.5 text-xl font-bold text-foreground sm:text-2xl">
          ExtraHelper
        </h3>
        <p className="mb-5 text-sm leading-relaxed text-muted-foreground">
          Multi-tenant restaurant POS, KOT, kitchen display &amp; inventory.
          Web console and offline-first Flutter staff app share one Supabase
          Postgres core with Drift outbox sync and Bluetooth thermal printing.
        </p>

        {/* Paired Safari + iPhone Poster */}
        <div className="relative mb-5 mt-auto flex items-end justify-center gap-3 pb-2 pt-2">
          <button
            type="button"
            onClick={() => onSelect(web)}
            className="w-[70%] transition-transform duration-300 hover:-translate-y-1"
            aria-label="Inspect ExtraHelper web platform"
          >
            <DevicePreview project={web} compact />
          </button>
          <button
            type="button"
            onClick={() => onSelect(mobile)}
            className="w-[29%] max-w-[130px] transition-transform duration-300 hover:-translate-y-2"
            aria-label="Inspect ExtraHelper Mobile app"
          >
            <DevicePreview project={mobile} compact />
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onSelect(web)}
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-primary/50 hover:bg-primary/5 hover:text-primary"
          >
            Web Platform <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onSelect(mobile)}
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-primary/50 hover:bg-primary/5 hover:text-primary"
          >
            Mobile App <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

function GymTrackSpotlight({
  onSelect,
}: {
  onSelect: (project: Project) => void;
}) {
  const app = getProjectById("gymtrack-pro")!;
  const [shotIdx, setShotIdx] = useState(0);
  const shots = app.screenshots ?? [];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.14 }}
      className="relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card/85 p-5 shadow-sm backdrop-blur-sm sm:p-6"
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-orange-500/[0.06] via-transparent to-emerald-500/[0.05]" />

      <div className="relative z-10 grid h-full grid-cols-1 items-center gap-5 sm:grid-cols-12">
        <div className="flex flex-col sm:col-span-6">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <Badge
              variant="outline"
              className="border-orange-500/30 bg-orange-500/10 text-orange-600 dark:text-orange-400"
            >
              <Watch className="mr-1 h-3 w-3" />
              iOS + watchOS
            </Badge>
            <Badge variant="secondary" className="text-xs">
              App Store
            </Badge>
          </div>

          <div className="mb-2 flex items-center gap-2.5">
            {app.iconSrc && (
              <img
                src={app.iconSrc}
                alt=""
                className="h-9 w-9 rounded-lg border border-border object-cover shadow-sm"
              />
            )}
            <h3 className="text-xl font-bold text-foreground sm:text-2xl">
              {app.title}
            </h3>
          </div>

          <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
            Native SwiftUI &amp; SwiftData workout tracker with companion Apple
            Watch app, widgets, Dynamic Island Live Activities, HealthKit &amp;
            CloudKit sync.
          </p>

          <div className="mb-4 flex flex-wrap gap-1.5">
            {["SwiftUI", "watchOS", "HealthKit", "CloudKit"].map((chip) => (
              <span
                key={chip}
                className="rounded-md border border-border bg-background/80 px-2 py-0.5 text-[11px] font-medium text-foreground/85"
              >
                {chip}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onSelect(app)}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-primary/50 hover:bg-primary/5 hover:text-primary"
            >
              Explore App <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
            <a
              href={app.primaryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <Smartphone className="h-3.5 w-3.5" />
              App Store
            </a>
          </div>
        </div>

        {/* Interactive Phone Screen Switcher */}
        <div className="flex flex-col items-center sm:col-span-6">
          <button
            type="button"
            onClick={() => onSelect(app)}
            className="w-[168px] transition-transform duration-300 hover:-translate-y-1 sm:w-[178px]"
            aria-label="Inspect GymTrack Pro details"
          >
            <DevicePreview project={app} screenIndex={shotIdx} compact />
          </button>

          {shots.length > 1 && (
            <div className="mt-3 flex items-center gap-1.5">
              {shots.map((shot, i) => (
                <button
                  key={shot.src}
                  type="button"
                  onClick={() => setShotIdx(i)}
                  aria-label={`Show ${shot.caption}`}
                  className={cn(
                    "h-1.5 rounded-full transition-all",
                    i === shotIdx
                      ? "w-5 bg-orange-500"
                      : "w-1.5 bg-foreground/20 hover:bg-foreground/40"
                  )}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

/* ── Individual Project Card ────────────────────────────────────────── */

function ProjectCard({
  project,
  onSelect,
}: {
  project: Project;
  onSelect: (project: Project) => void;
}) {
  const isMobile = project.frame === "iphone";
  const [shotIdx, setShotIdx] = useState(0);
  const shots = project.screenshots ?? [];

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.25 }}
      onClick={() => onSelect(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(project);
        }
      }}
      className="group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-border bg-card/85 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {/* Visual Preview Area */}
      <div
        className={cn(
          "relative flex items-center justify-center border-b border-border/70 bg-gradient-to-br p-4 sm:p-5",
          project.gradient,
          isMobile ? "min-h-[280px] flex-col" : "pt-5 pb-3"
        )}
      >
        {isMobile ? (
          <>
            <div className="w-[138px] transition-transform duration-300 group-hover:scale-[1.03]">
              <DevicePreview project={project} screenIndex={shotIdx} compact />
            </div>
            {shots.length > 1 && (
              <div
                className="mt-3 flex items-center gap-1.5"
                onClick={(e) => e.stopPropagation()}
              >
                {shots.map((shot, i) => (
                  <button
                    key={shot.src}
                    type="button"
                    onClick={() => setShotIdx(i)}
                    aria-label={`Show ${project.title} ${shot.caption}`}
                    className={cn(
                      "h-1.5 rounded-full transition-all",
                      i === shotIdx
                        ? "w-4 bg-primary"
                        : "w-1.5 bg-foreground/25 hover:bg-foreground/45"
                    )}
                  />
                ))}
              </div>
            )}
          </>
        ) : (
          <div className="w-full transition-transform duration-300 group-hover:scale-[1.02]">
            <DevicePreview project={project} compact />
          </div>
        )}

        {/* Top-right status pill */}
        {project.badge && (
          <span className="absolute right-3 top-3 rounded-full border border-border/80 bg-background/90 px-2.5 py-0.5 text-[10px] font-semibold text-foreground shadow-sm backdrop-blur">
            {project.badge}
          </span>
        )}
      </div>

      {/* Content Area */}
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-primary">
            {CATEGORY_LABELS[project.category]}
          </span>
        </div>

        <div className="mb-1.5 flex items-center gap-2.5">
          {project.iconSrc && (
            <img
              src={project.iconSrc}
              alt=""
              className="h-7 w-7 rounded-lg border border-border object-cover"
            />
          )}
          <h3 className="text-lg font-bold text-foreground transition-colors group-hover:text-primary">
            {project.title}
          </h3>
        </div>

        <p className="mb-3 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {project.description}
        </p>

        {/* Highlight Metrics Strip */}
        {project.metrics && project.metrics.length > 0 && (
          <div className="mb-3 flex flex-wrap gap-1.5">
            {project.metrics.map((metric) => (
              <span
                key={metric}
                className="rounded-md border border-border/80 bg-muted/70 px-2 py-0.5 text-[11px] font-medium text-foreground/90"
              >
                {metric}
              </span>
            ))}
          </div>
        )}

        {/* Tags */}
        <div className="mb-4 flex flex-wrap gap-1.5">
          {project.tags.slice(0, 3).map((tag) => (
            <Badge
              key={tag}
              variant="outline"
              className="border-border/70 bg-transparent text-[10px] text-muted-foreground"
            >
              {tag}
            </Badge>
          ))}
        </div>

        {/* Footer Links */}
        <div className="mt-auto flex items-center justify-between gap-2 border-t border-border/60 pt-3">
          <div
            className="flex flex-wrap items-center gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            {project.links.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-foreground/85 transition-colors hover:text-primary"
              >
                <SmallLinkIcon kind={link.kind} />
                {link.label}
              </a>
            ))}
          </div>

          <span className="inline-flex items-center gap-0.5 text-xs font-medium text-primary opacity-80 transition-opacity group-hover:opacity-100">
            Details
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </motion.article>
  );
}

/* ── Main Section ───────────────────────────────────────────────────── */

export function ProjectsSection() {
  const [activeTab, setActiveTab] = useState<FilterTab>("featured");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const visibleProjects = useMemo(() => {
    if (activeTab === "all") return projects;
    if (activeTab === "featured") return projects.filter((p) => p.featured);
    return projects.filter((p) => p.category === activeTab);
  }, [activeTab]);

  return (
    <section id="projects" className="relative py-20">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          className="mb-14 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="mb-4 text-4xl font-bold md:text-5xl">
            <GradientText>Featured Projects</GradientText>
          </h2>
          <p className="mx-auto max-w-2xl text-base text-muted-foreground sm:text-lg">
            Shipped App Store apps, full-stack SaaS ecosystems, WordPress
            plugins serving millions, AI tools, and smart contracts.
          </p>
        </motion.div>

        {/* Flagship Mobile & Ecosystem Showcase */}
        <div className="mx-auto mb-16 max-w-7xl space-y-6">
          <LordOfGymsEcosystem onSelect={setSelectedProject} />
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <ExtraHelperEcosystem onSelect={setSelectedProject} />
            <GymTrackSpotlight onSelect={setSelectedProject} />
          </div>
        </div>

        {/* Filter Bar */}
        <div className="mx-auto mb-10 max-w-7xl">
          <div className="mb-4 flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h3 className="text-2xl font-bold text-foreground">
                Explore All Work
              </h3>
              <p className="text-sm text-muted-foreground">
                Click any project card to inspect full architecture, highlights,
                and links.
              </p>
            </div>
            <span className="text-xs font-medium text-muted-foreground">
              Showing {visibleProjects.length} of {projects.length} projects
            </span>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {CATEGORY_TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "relative inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition-colors sm:text-sm",
                    active
                      ? "border-transparent text-primary-foreground"
                      : "border-border bg-card/70 text-foreground/80 hover:border-foreground/25 hover:text-foreground"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="projectFilterPill"
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-brand to-brand-2 shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                  <span
                    className={cn(
                      "relative z-10 rounded-full px-1.5 py-0.5 text-[10px]",
                      active
                        ? "bg-white/20 text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                    )}
                  >
                    {getTabCount(tab.id)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Filtered Projects Grid */}
        <motion.div
          layout
          className={cn(
            "mx-auto grid max-w-7xl gap-5",
            activeTab === "mobile"
              ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
              : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
          )}
        >
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={setSelectedProject}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* CTA */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <p className="mb-6 text-muted-foreground">
            Interested in collaborating on the next big thing?
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand to-brand-2 px-8 py-3 font-semibold text-primary-foreground transition-all hover:scale-105 hover:brightness-110"
          >
            Let&apos;s Work Together
          </a>
        </motion.div>
      </div>

      {/* Rich Project Detail Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={setSelectedProject}
      />
    </section>
  );
}
