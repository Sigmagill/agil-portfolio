import Overlay from "./Overlay";
import { projects, projectStacks, projectRoles } from "../data/portfolio";
export default function CaseStudy({
  id,
  onClose,
}: {
  id: string;
  onClose: () => void;
}) {
  const p = projects.find((item) => item.id === id);
  if (!p) return null;
  return (
    <Overlay drawer label={p.title} onClose={onClose}>
      <div className="case-content" key={id}>
        <span className="type">{p.category}</span>
        <h2>{p.title}</h2>
        <h3>Problem / context</h3>
        <p>{p.description}</p>
        <h3>Approach</h3>
        <p>{p.details}</p>
        <h3>Tech stack</h3>
        <div className="tech-tags">
          {projectStacks[id].length ? (
            projectStacks[id].map((t) => <span key={t}>{t}</span>)
          ) : (
            <p>Concept stage — implementation stack not specified.</p>
          )}
        </div>
        <h3>My role</h3>
        <p>{projectRoles[id]}</p>
        {p.url && (
          <a
            className="line"
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {p.linkLabel ?? "View project"} ↗
          </a>
        )}
      </div>
    </Overlay>
  );
}
