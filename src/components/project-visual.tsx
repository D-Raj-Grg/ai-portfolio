"use client";

import { useState } from "react";
import { Iphone } from "./magicui/iphone";
import { Safari } from "./magicui/safari";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

/**
 * Branded placeholder shown inside a device frame when a screenshot hasn't
 * been captured yet or fails to load — avoids broken image icons while
 * keeping the layout and visual polish intact.
 */
function FrameFallback({
  project,
  compact = false,
}: {
  project: Project;
  compact?: boolean;
}) {
  const Icon = project.icon;

  return (
    <div
      className={cn(
        "flex h-full w-full flex-col items-center justify-center bg-gradient-to-br p-6 text-center",
        project.gradient,
        "bg-card"
      )}
    >
      <div
        className={cn(
          "flex items-center justify-center rounded-2xl shadow-sm ring-1 ring-black/5 dark:ring-white/10",
          compact ? "mb-3 h-12 w-12" : "mb-4 h-16 w-16"
        )}
        style={{ backgroundColor: `${project.color}1f` }}
      >
        {project.iconSrc ? (
          <img
            src={project.iconSrc}
            alt={project.title}
            className="h-full w-full rounded-2xl object-cover"
          />
        ) : (
          <Icon
            className={compact ? "h-6 w-6" : "h-8 w-8"}
            style={{ color: project.color }}
          />
        )}
      </div>
      <p
        className={cn(
          "font-semibold tracking-tight text-foreground",
          compact ? "text-xs" : "text-sm"
        )}
      >
        {project.title}
      </p>
      {project.metrics && project.metrics.length > 0 && (
        <div className="mt-2.5 flex flex-wrap justify-center gap-1.5">
          {project.metrics.slice(0, compact ? 2 : 3).map((metric) => (
            <span
              key={metric}
              className="rounded-full border border-border/80 bg-background/80 px-2 py-0.5 text-[10px] font-medium text-foreground/80"
            >
              {metric}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

interface DevicePreviewProps {
  project: Project;
  className?: string;
  screenIndex?: number;
  compact?: boolean;
}

/**
 * Renders a project's screenshot inside Magic UI's `<Iphone>` or `<Safari>`
 * device frame, with an automatic graceful fallback if the image is missing
 * or fails to load.
 */
export function DevicePreview({
  project,
  className,
  screenIndex = 0,
  compact = false,
}: DevicePreviewProps) {
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});
  const activeShot = project.screenshots?.[screenIndex] ?? project.screenshots?.[0];
  const hasValidShot = Boolean(activeShot && !failedSrcs[activeShot.src]);

  const markFailed = (src: string) => {
    setFailedSrcs((prev) => (prev[src] ? prev : { ...prev, [src]: true }));
  };

  if (project.frame === "iphone") {
    if (project.presentation === "poster" && hasValidShot && activeShot) {
      return (
        <div
          className={cn(
            "relative aspect-[436/904] w-full overflow-hidden rounded-[1.85rem] bg-neutral-950 ring-1 ring-black/10 drop-shadow-[0_18px_32px_rgba(0,0,0,0.16)] dark:ring-white/15 dark:drop-shadow-[0_18px_36px_rgba(0,0,0,0.48)]",
            className
          )}
        >
          <img
            src={activeShot.src}
            alt={`${project.title} — ${activeShot.caption}`}
            loading="lazy"
            onError={() => markFailed(activeShot.src)}
            className="h-full w-full object-cover object-top"
          />
        </div>
      );
    }

    return (
      <Iphone
        aria-label={`${project.title} app screenshot`}
        className={cn(
          "drop-shadow-[0_18px_32px_rgba(0,0,0,0.16)] dark:drop-shadow-[0_18px_36px_rgba(0,0,0,0.45)]",
          className
        )}
      >
        {hasValidShot && activeShot ? (
          <img
            src={activeShot.src}
            alt={`${project.title} — ${activeShot.caption}`}
            loading="lazy"
            onError={() => markFailed(activeShot.src)}
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <FrameFallback project={project} compact={compact} />
        )}
      </Iphone>
    );
  }

  return (
    <Safari
      url={project.urlLabel}
      mode="default"
      aria-label={`${project.title} website preview`}
      className={cn(
        "drop-shadow-[0_14px_28px_rgba(0,0,0,0.10)] dark:drop-shadow-[0_16px_32px_rgba(0,0,0,0.42)]",
        className
      )}
    >
      {hasValidShot && activeShot ? (
        <img
          src={activeShot.src}
          alt={`${project.title} — ${activeShot.caption}`}
          loading="lazy"
          onError={() => markFailed(activeShot.src)}
          className="h-full w-full object-cover object-top"
        />
      ) : (
        <FrameFallback project={project} compact={compact} />
      )}
    </Safari>
  );
}
