import SectionLabel from "../components/SectionLabel";
import { experiences, impact } from "../data/portfolio";

export default function Organizations() {
  const [bem, ppk] = experiences;
  return (
    <section className="block dark timeline-section" id="organizations">
      <SectionLabel>Organizations</SectionLabel>
      <div className="timeline-layout">
        <h2 data-reveal>
          Student
          <br />
          <em>leadership</em>
        </h2>
        <div className="timeline-list">
          <article className="timeline-row" data-reveal tabIndex={0}>
            <div>
              <h3>Kepala Divisi Rumah Tangga</h3>
              <p>{bem.title}</p>
              <small>{bem.description}</small>
            </div>
            <time>2026 – 2027</time>
          </article>
          <article className="timeline-row" data-reveal tabIndex={0}>
            <div>
              <h3>Staff Divisi Rumah Tangga</h3>
              <p>{bem.title}</p>
            </div>
            <time>2025 – 2026</time>
          </article>
          <article className="timeline-row" tabIndex={0} data-reveal>
            <div>
              <h3>Wakil Ketua PPK Ormawa · JAGATARA</h3>
              <p>{bem.title2}</p>
              <small>{ppk.description}</small>
              <dl className="ppk-stats">
                {impact.map((item) => (
                  <div key={item.label}>
                    <dt>{item.label}</dt>
                    <dd>{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <time> Februari - Oktober 2026</time>
          </article>
        </div>
      </div>
    </section>
  );
}
