import type { ReactNode } from "react";

export default function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <div className="kicker" data-reveal>
      {children}
    </div>
  );
}
