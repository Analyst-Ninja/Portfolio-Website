import Link from "next/link";
import { ArrowRight, ArrowUpRight, ExternalLink, Lock } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import type { Accent, Project } from "@/data/portfolioData";
import { cn } from "@/lib/utils";

// Per-project accent dot/glow. Add an entry here when adding a new `accent`.
export const ACCENTS: Record<Accent, string> = {
  gold: "bg-amber-400",
  vector: "bg-violet-400",
  feeds: "bg-lime-400",
  lake: "bg-sky-400",
  stream: "bg-cyan-400",
  airflow: "bg-teal-400",
  api: "bg-indigo-400",
  realtime: "bg-rose-400",
  product: "bg-emerald-400",
  ai: "bg-fuchsia-400",
};

const MAX_CHIPS = 4;

export default function ProjectCard({
  project,
  index,
  className,
  wide = false,
}: {
  project: Project;
  index: number;
  className?: string;
  /** Spotlight layout from md up: every highlight and more chips. */
  wide?: boolean;
}) {
  const p = project;
  const chips = wide ? p.stack : p.stack.slice(0, MAX_CHIPS);
  return (
    <Card
      data-reveal
      className={cn(
        "group relative gap-4 overflow-hidden py-5 transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-foreground/25",
        className
      )}
    >
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute -right-16 -top-16 size-40 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-25",
          ACCENTS[p.accent]
        )}
      />
      <CardHeader>
        <div className="flex items-center justify-between font-mono text-xs text-muted-foreground">
          <span className="flex items-center gap-2">
            <span className={cn("size-2 rounded-full", ACCENTS[p.accent])} />
            {String(index).padStart(2, "0")} · {p.year}
          </span>
          <span className="flex items-center gap-1.5">
            {p.badge ? (
              <Badge className={cn("font-mono font-normal text-black", ACCENTS[p.accent])}>{p.badge}</Badge>
            ) : null}
            <Badge variant={p.status === "Live Demo" ? "default" : "outline"} className="font-mono font-normal">
              {p.status}
            </Badge>
          </span>
        </div>
        <CardTitle className={cn("mt-2 font-display text-xl tracking-tight", wide && "md:text-3xl")}>{p.title}</CardTitle>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col gap-3">
        <p className={cn("line-clamp-2 text-sm leading-relaxed text-muted-foreground", wide && "md:line-clamp-none md:max-w-3xl")} title={p.summary}>
          {p.summary}
        </p>
        {wide ? (
          <ul className="hidden gap-x-6 gap-y-2 md:grid md:grid-cols-3">
            {p.highlights.map((h) => (
              <li key={h} className="flex gap-2 font-mono text-xs leading-relaxed text-signal">
                <span aria-hidden>→</span>
                {h}
              </li>
            ))}
          </ul>
        ) : null}
        <p className={cn("flex gap-2 font-mono text-xs leading-relaxed text-signal", wide && "md:hidden")}>
          <span aria-hidden>→</span>
          {p.highlights[0]}
        </p>
        <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
          {chips.map((s, i) => (
            <span
              key={s}
              className={cn(
                "rounded-full border px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground",
                i >= MAX_CHIPS && "hidden md:inline"
              )}
            >
              {s}
            </span>
          ))}
          {p.stack.length > MAX_CHIPS ? (
            <span className={cn("px-1 py-0.5 font-mono text-[11px] text-muted-foreground", wide && "md:hidden")}>
              +{p.stack.length - MAX_CHIPS}
            </span>
          ) : null}
        </div>
      </CardContent>

      <CardFooter className="gap-5 border-t pt-4 text-sm">
        <RepoLink repo={p.repo} />
        {p.caseStudy ? (
          <Link href={p.caseStudy} className="inline-flex items-center gap-1 font-medium text-signal hover:underline underline-offset-4">
            Case study <ArrowRight className="size-4" />
          </Link>
        ) : null}
        {p.live ? (
          <a href={p.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-medium hover:text-signal">
            Live app <ExternalLink className="size-3.5" />
          </a>
        ) : null}
      </CardFooter>
    </Card>
  );
}

/** "Code" link, or a muted "Private repo" label when the repo isn't public. */
export function RepoLink({ repo }: { repo?: string }) {
  if (!repo) {
    return (
      <span className="inline-flex items-center gap-1 text-muted-foreground">
        <Lock className="size-3.5" /> Private repo
      </span>
    );
  }
  return (
    <a href={repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-medium hover:text-signal">
      Code <ArrowUpRight className="size-4" />
    </a>
  );
}
