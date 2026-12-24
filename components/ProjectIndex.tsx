"use client";

import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { otherTools, projects, skillGroups } from "@/data/projects";

const count = (tech: string) => projects.filter((p) => p.stack.includes(tech)).length;

/** Keahlian sekaligus filter: tiap teknologi menunjukkan proyek yang memakainya. */
export function ProjectIndex() {
  const [tech, setTech] = useState<string | null>(null);
  const [expanded, setExpanded] = useState(false);
  const matches = tech ? projects.filter((p) => p.stack.includes(tech)) : projects;
  const visible = tech || expanded ? matches : matches.slice(0, 10);

  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}>
      <div className="grid gap-12 lg:grid-cols-[21rem_1fr] lg:gap-20">
        <div className="self-start lg:sticky lg:top-24">
          {skillGroups.map((group) => (
            <div key={group.name} role="group" aria-label={group.name} className="mb-6">
              <h3 className="mb-2 font-semibold">{group.name}</h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={tech === item}
                    onClick={() => setTech(tech === item ? null : item)}
                    className="min-h-10 rounded-full bg-paper px-3.5 pt-1 text-[0.95rem] transition-colors hover:bg-water aria-pressed:bg-route aria-pressed:text-paper"
                  >
                    {item} <span className="tabular-nums opacity-70">{count(item)}</span>
                  </button>
                ))}
              </div>
            </div>
          ))}
          <p className="text-[0.95rem] text-muted">Juga pernah memakai {otherTools.join(", ")}.</p>
        </div>

        <div>
          <div className="flex min-h-11 items-center justify-between gap-4">
            <p aria-live="polite" className="font-semibold">
              {tech ? `${matches.length} proyek memakai ${tech}` : `Semua proyek (${projects.length})`}
            </p>
            {tech && (
              <button type="button" onClick={() => setTech(null)} className="link min-h-11">
                Tampilkan semua
              </button>
            )}
          </div>
          <ul>
            <AnimatePresence initial={false} mode="popLayout">
              {visible.map((p) => (
                <motion.li
                  key={p.slug}
                  layout="position"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="grid gap-x-8 gap-y-2 border-t border-ink/20 py-5 sm:grid-cols-[1fr_auto]"
                >
                  <div>
                    <h4 className="text-xl font-semibold">
                      {p.points ? (
                        <Link href={`/proyek/${p.slug}`} className="link">
                          {p.name}
                        </Link>
                      ) : (
                        p.name
                      )}
                    </h4>
                    <p className="mt-1 max-w-[60ch]">{p.summary}</p>
                    <p className="mt-1 text-[0.95rem] text-muted">{p.stack.join(", ")}</p>
                  </div>
                  <div className="flex gap-5 sm:flex-col sm:items-end sm:gap-1">
                    <span className="tabular-nums text-muted">{p.year}</span>
                    {p.demo && (
                      <a href={p.demo} target="_blank" rel="noopener" className="link" aria-label={`Demo ${p.name}`}>
                        Demo <ArrowUpRight className="icon inline" aria-hidden="true" />
                      </a>
                    )}
                    {p.repo && (
                      <a href={p.repo} target="_blank" rel="noopener" className="link" aria-label={`Kode ${p.name}`}>
                        Kode <ArrowUpRight className="icon inline" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
          {!tech && !expanded && (
            <button type="button" onClick={() => setExpanded(true)} className="btn btn-quiet mt-4">
              Tampilkan {projects.length - visible.length} proyek lainnya
            </button>
          )}
        </div>
      </div>
    </MotionConfig>
  );
}
