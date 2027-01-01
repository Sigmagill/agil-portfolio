import DownloadCV from "../components/DownloadCV";
import SectionLabel from "../components/SectionLabel";
import { bio } from "../data/portfolio";

export default function About() {
  return (
    <section id="about" className="paper block">
      <SectionLabel>About me</SectionLabel>
      <div className="about-grid">
        <h2 data-reveal>
          More than
          <br />
          <em>just code</em>
        </h2>
        <div className="bio" data-reveal>
          {bio.map((text) => (
            <p key={text}>{text}</p>
          ))}
          <div className="bio-links">
            <DownloadCV />
            <a className="line" href="#organizations">
              My organizations
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
