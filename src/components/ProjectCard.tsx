import { projectStacks } from "../data/portfolio";
import type { Project } from "../data/portfolio";

function ProjectArtwork({ project }: { project: Project }) {
  if (project.image)
    return (
      <img
        className="poster project-image"
        loading="lazy"
        src={project.image}
        alt={project.title + " screenshot"}
      />
    );
  switch (project.artwork) {
    case "milk":
      return (
        <div className="poster milk" aria-hidden="true">
          <strong>
            Sleepy
            <br />
            Milk.
          </strong>
        </div>
      );
    case "route":
      return (
        <div className="poster route" aria-hidden="true">
          <strong>SafeRoute</strong>
        </div>
      );
    case "sport":
      return (
        <div className="poster sport" aria-hidden="true">
          <div className="court" />
          <strong>FuS</strong>
          <i />
        </div>
      );
    case "fruit":
      return (
        <div className="poster fruit" aria-hidden="true">
          <div className="fruit-grid" />
          <strong>
            RGB
            <br />
            HSV
          </strong>
          <div className="berry" />
        </div>
      );
    case "net":
      return (
        <div className="poster net" aria-hidden="true">
          <div className="signal" />
          <strong>NETBILL</strong>
        </div>
      );
  }
}

export default function ProjectCard({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: (id: string) => void;
}) {
  return (
    <article className="project-card">
      <ProjectArtwork project={project} />
      <div className="project-body">
        <div className="type">{project.category}</div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="tech-tags">
          {projectStacks[project.id].map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        <button
          className="project-details"

          onClick={() => onOpen(project.id)}
        >
          Project details <span>↗</span>
        </button>
      </div>
    </article>
  );
}
