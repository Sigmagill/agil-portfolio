import { useState } from "react";
import Overlay from "./Overlay";
import { activeNavigation, contact, projects } from "../data/portfolio";
export default function CommandPalette({
  musicLabel,
  toggleMusic,
  onClose,
  onProject,
  background,
  onToggle,
}: {
  musicLabel: string;
  toggleMusic: () => void;
  onClose: () => void;
  onProject: (id: string) => void;
  background: boolean;
  onToggle: () => void;
}) {
  const [query, setQuery] = useState("");
  const commands = [
    { name: musicLabel, action: toggleMusic },
    {
      name: "Download CV",
      action: () => {
        onClose();
        document.getElementById("cv-download")?.click();
      },
    },
    ...activeNavigation.map((n) => ({
      name: "Go to " + n.label,
      action: () => {
        onClose();
        requestAnimationFrame(() =>
          document.getElementById(n.id)?.scrollIntoView(),
        );
      },
    })),
    ...projects.map((p) => ({
      name: "View " + p.title,
      action: () => {
        onClose();
        onProject(p.id);
      },
    })),
    {
      name: "Open GitHub ↗",
      action: () => {
        window.open(contact.github, "_blank", "noopener,noreferrer");
        onClose();
      },
    },
    {
      name: background
        ? "Pause background animation"
        : "Resume background animation",
      action: () => {
        onToggle();
        onClose();
      },
    },
    ...(contact.email
      ? [
          {
            name: "Copy email",
            action: () => {
              void navigator.clipboard.writeText(contact.email);
              onClose();
            },
          },
        ]
      : []),
  ];
  const shown = commands.filter((c) =>
    c.name.toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <Overlay label="Command palette" onClose={onClose}>
      <input
        data-initial-focus
        className="command-search"
        placeholder="Search pages, projects, actions…"
        aria-label="Search commands"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && shown.length) {
            e.preventDefault();
            e.stopPropagation();
            shown[0].action();
          }
        }}
      />
      <div className="command-items">
        {shown.map((c) => (
          <button key={c.name} onClick={c.action}>
            {c.name}
            <span>↗</span>
          </button>
        ))}
        {!shown.length && <p>No matching commands.</p>}
      </div>
      <small className="command-hint">
        Tab to navigate · Enter to select · Esc to close
      </small>
    </Overlay>
  );
}
