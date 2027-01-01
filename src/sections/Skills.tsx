import SectionLabel from "../components/SectionLabel";
import { skillTracks } from "../data/portfolio";

export default function Skills() {
  return (
    <section className="block dark skill-section" id="skills">
      <SectionLabel>Skills &amp; tools</SectionLabel>
      <div className="skill-heading">
        <h2 data-reveal>
          My <em>skill</em> and <em></em> <em>Toolkit</em>   
        </h2>
      </div>
      {skillTracks.map((track, index) => (
        <div className="skill-lane" key={track.title}>
          <h3>{track.title}</h3>
          <div className="skill-window">
            <div className={"skill-track lane-" + index}>
              {[0, 1].map((copy) => (
                <div
                  className="skill-group"
                  key={copy}
                  aria-hidden={copy === 1}
                >
                  {track.tools.map((tool) => (
                    <span className="skill-chip" key={tool}>
                      <i aria-hidden="true">✳</i>
                      {tool}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
