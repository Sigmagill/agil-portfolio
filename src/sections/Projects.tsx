import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import ProjectCard from "../components/ProjectCard";
import SectionLabel from "../components/SectionLabel";
import { projects } from "../data/portfolio";
const filters = ["All", "Mobile", "AI & Vision", "Web"];
export default function Projects({ onOpen }: { onOpen: (id: string) => void }) {
  const [active, setActive] = useState("All");
  const [expanded, setExpanded] = useState(false);
  const reduced = useReducedMotion();
  const matches = projects.filter(
    (p) => active === "All" || p.filter === active,
  );
  return (
    <section className="block" id="projects">
      <SectionLabel>Portfolio</SectionLabel>
      <h2 data-reveal>
        Selected <em>projects</em>
      </h2>
      <div className="filters" role="group" aria-label="Filter projects">
        {filters.map((f) => (
          <button
            key={f}
            aria-pressed={active === f}
            onClick={() => {
              if (active !== f) {
                setExpanded(false);
                setActive(f);
              }
            }}
          >
            {active === f && (
              <motion.span
                className="filter-active"
                layoutId={reduced ? undefined : "filter-active"}
              />
            )}
            <span className="filter-label">{f}</span>
          </button>
        ))}
        <span aria-live="polite">
          {expanded ? matches.length : Math.min(2, matches.length)} of{" "}
          {matches.length} projects
        </span>
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={active}
          id="project-list"
          className="projects v4-projects"
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: reduced ? 0 : -8 }}
          transition={{
            duration: reduced ? 0 : 0.22,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {(expanded ? matches : matches.slice(0, 2)).map((p, i) => (
            <motion.div
              key={p.id}
              className="project-cell"
              initial={i < 2 || reduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.36, delay: Math.max(0, i - 2) * 0.06 }}
            >
              <ProjectCard project={p} onOpen={onOpen} />
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>
      {matches.length > 2 && (
        <button
          className="more"
          aria-controls="project-list"
          aria-expanded={expanded}
          onClick={() => {
            if (expanded) document.getElementById("projects")?.scrollIntoView();
            setExpanded(!expanded);
          }}
        >
          {expanded ? "Show less −" : "Show more +"}
        </button>
      )}
    </section>
  );
}
