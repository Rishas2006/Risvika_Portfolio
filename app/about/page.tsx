import CTA from "@/components/CTA";
import { Ico, PageTitle, Reveal, Tilt } from "@/components/ui";
import { portfolio as p } from "@/data/portfolio";

export default function About() {
  return (
    <>
      <section className="sec wrap">
        <PageTitle label="About" title="About Me" lead={p.about.join(" ")} />
        <div className="grid g4">
          {p.aboutCards.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.07}>
              <Tilt className="x-card">
                <div className="ico">
                  <Ico name={c.icon} />
                </div>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="sec wrap">
        <Reveal>
          <div className="sec-head">
            <span className="eyebrow-mono">// Now</span>
            <h2>Currently focused on</h2>
          </div>
          <div className="tags big">
            {p.focus.map((f) => (
              <span key={f}>{f}</span>
            ))}
          </div>
        </Reveal>
      </section>
      <section className="sec wrap philo">
        <span className="eyebrow-mono">// Philosophy</span>
        <h2>
          {p.philosophy.map((w, i) => (
            <Reveal key={w} delay={i * 0.18} className="w">
              <span>{w}</span>
            </Reveal>
          ))}
        </h2>
      </section>
      <CTA
        eyebrow="NEXT STEP"
        title="See what I'm working on"
        text="Browse my skills and projects, or get in touch."
        a={["View projects", "/projects"]}
        b={["Contact me", "/contact"]}
      />
    </>
  );
}
