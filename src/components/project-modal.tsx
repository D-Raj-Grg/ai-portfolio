"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  Smartphone,
  X,
  ArrowUpRight,
} from "lucide-react";
import {
  CATEGORY_LABELS,
  getProjectById,
  type Project,
  type ProjectLink,
} from "@/data/projects";
import { DevicePreview } from "./project-visual";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";

function LinkIcon({ kind }: { kind: ProjectLink["kind"] }) {
  if (kind === "github") return <Github className="h-4 w-4" />;
  if (kind === "appstore") return <Smartphone className="h-4 w-4" />;
  return <ExternalLink className="h-4 w-4" />;
}

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onSelectProject: (project: Project) => void;
}

export function ProjectModal({
  project,
  onClose,
  onSelectProject,
}: ProjectModalProps) {
  const [screenIndex, setScreenIndex] = useState(0);

  useEffect(() => {
    setScreenIndex(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  const shots = project?.screenshots ?? [];
  const hasMultipleShots = shots.length > 1;
  const relatedProjects =
    project?.relatedIds
      ?.map((id) => getProjectById(id))
      .filter((item): item is Project => Boolean(item)) ?? [];

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-3 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: "spring", stiffness: 360, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-2xl border border-border bg-card shadow-2xl"
          >
            {/* Close button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="sticky top-3 z-20 float-right mr-3 mt-3 inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background/90 text-foreground/80 backdrop-blur transition-colors hover:bg-muted hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="grid grid-cols-1 gap-6 p-5 pt-4 sm:p-8 lg:grid-cols-12 lg:gap-8">
              {/* Visual Column */}
              <div
                className={`flex flex-col items-center justify-center rounded-xl border border-border/70 bg-gradient-to-br p-6 ${project.gradient} lg:col-span-5`}
              >
                <div
                  className={
                    project.frame === "iphone"
                      ? "w-full max-w-[235px]"
                      : "w-full"
                  }
                >
                  <DevicePreview
                    project={project}
                    screenIndex={screenIndex}
                  />
                </div>

                {hasMultipleShots && (
                  <div className="mt-5 flex w-full items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        setScreenIndex((i) => (i - 1 + shots.length) % shots.length)
                      }
                      aria-label="Previous screenshot"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-background/90 text-foreground transition-colors hover:bg-muted"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <div className="flex flex-col items-center gap-1.5">
                      <span className="text-xs font-medium text-foreground/80">
                        {shots[screenIndex]?.caption}
                      </span>
                      <div className="flex items-center gap-1.5">
                        {shots.map((shot, i) => (
                          <button
                            key={shot.src}
                            type="button"
                            onClick={() => setScreenIndex(i)}
                            aria-label={`View screenshot ${i + 1}: ${shot.caption}`}
                            className={`h-1.5 rounded-full transition-all ${
                              i === screenIndex
                                ? "w-5 bg-primary"
                                : "w-1.5 bg-foreground/25 hover:bg-foreground/45"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setScreenIndex((i) => (i + 1) % shots.length)}
                      aria-label="Next screenshot"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-background/90 text-foreground transition-colors hover:bg-muted"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>

              {/* Details Column */}
              <div className="flex flex-col lg:col-span-7">
                <div className="mb-3 flex flex-wrap items-center gap-2 pr-8">
                  <Badge
                    variant="outline"
                    className="border-primary/30 bg-primary/10 text-primary"
                  >
                    {CATEGORY_LABELS[project.category]}
                  </Badge>
                  {project.badge && (
                    <Badge variant="secondary" className="text-xs">
                      {project.badge}
                    </Badge>
                  )}
                </div>

                <div className="mb-2 flex items-center gap-3">
                  {project.iconSrc && (
                    <img
                      src={project.iconSrc}
                      alt=""
                      className="h-11 w-11 rounded-xl border border-border object-cover shadow-sm"
                    />
                  )}
                  <h3
                    id="project-modal-title"
                    className="text-2xl font-bold text-foreground sm:text-3xl"
                  >
                    {project.title}
                  </h3>
                </div>

                <p className="mb-4 text-base font-medium text-foreground/85">
                  {project.description}
                </p>

                {project.metrics && project.metrics.length > 0 && (
                  <div className="mb-5 flex flex-wrap gap-2">
                    {project.metrics.map((metric) => (
                      <span
                        key={metric}
                        className="rounded-md border border-border bg-muted/70 px-2.5 py-1 text-xs font-semibold text-foreground"
                      >
                        {metric}
                      </span>
                    ))}
                  </div>
                )}

                <p className="mb-5 text-sm leading-relaxed text-muted-foreground">
                  {project.longDescription}
                </p>

                {project.highlights.length > 0 && (
                  <div className="mb-5">
                    <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-foreground/70">
                      Key Highlights
                    </h4>
                    <ul className="space-y-1.5">
                      {project.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-sm text-foreground/85"
                        >
                          <span className="mt-0.5 text-primary">▸</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="mb-6 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <Badge
                      key={tag}
                      variant="outline"
                      className="border-border bg-background/60 text-xs text-foreground/80"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>

                {/* Action Links */}
                <div className="flex flex-wrap gap-2.5">
                  {project.links.map((link, i) => (
                    <Button
                      key={link.url}
                      asChild
                      variant={i === 0 ? "default" : "outline"}
                      className={
                        i === 0
                          ? "bg-gradient-to-r from-brand to-brand-2 text-primary-foreground hover:brightness-110"
                          : ""
                      }
                    >
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <LinkIcon kind={link.kind} />
                        {link.label}
                      </a>
                    </Button>
                  ))}
                </div>

                {/* Related Ecosystem Projects */}
                {relatedProjects.length > 0 && (
                  <div className="mt-6 border-t border-border pt-4">
                    <h4 className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-foreground/70">
                      Part of the same ecosystem
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {relatedProjects.map((rel) => (
                        <button
                          key={rel.id}
                          type="button"
                          onClick={() => onSelectProject(rel)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background/70 px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-primary/40 hover:bg-primary/5 hover:text-primary"
                        >
                          <span>{rel.title}</span>
                          <span className="text-muted-foreground">
                            · {CATEGORY_LABELS[rel.category]}
                          </span>
                          <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
