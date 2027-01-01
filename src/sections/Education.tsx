import SectionLabel from "../components/SectionLabel";
import { education } from "../data/portfolio";

export default function Education() {
  return (
    <section className="block dark timeline-section" id="education">
      <SectionLabel>Education</SectionLabel>
      <div className="timeline-layout">
        <h2 data-reveal>
          Learning
          <br />
          <em>journey</em>
        </h2>
        <div className="timeline-list">
          {education.map((school) => (
            <article
              className="timeline-row"
              key={school.institution}
              data-reveal
              tabIndex={0}
            >
              <div>
                <h3>{school.institution}</h3>
                <p>
                  {[school.degree, school.faculty].filter(Boolean).join(" · ")}
                </p>
                {school.topics.length > 0 && (
                  <small>{school.topics.join(" · ")}</small>
                )}
              </div>
              <time>{school.years}</time>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
