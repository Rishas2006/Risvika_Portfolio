import CTA from "@/components/CTA";
import ServiceCard from "@/components/ServiceCard";
import { PageTitle, Reveal, Tilt } from "@/components/ui";
import { process, services } from "@/data/services";

export default function Services() {
  return (
    <>
      <section className="sec wrap">
        <PageTitle
          label="Services"
          title="How I Can Help"
          lead="From the first idea to a live product, here is what I can build for you."
        />
        <div className="grid g3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08}>
              <ServiceCard s={s} i={i} />
            </Reveal>
          ))}
        </div>
      </section>
      <section className="sec wrap steps">
        <Reveal>
          <div className="sec-head">
            <span className="eyebrow-mono">// Process</span>
            <h2>How we work together</h2>
            <p>
              A simple, transparent process so you always know what happens
              next.
            </p>
          </div>
          <div className="grid g4">
            {process.map((p, i) => (
              <Tilt className="x-card" key={p.title}>
                <span className="num">0{i + 1}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </Tilt>
            ))}
          </div>
        </Reveal>
      </section>
      <CTA
        eyebrow="LET'S WORK TOGETHER"
        title="Have a project in mind?"
        text="Tell me about your idea and I will reply with the next steps."
        a={["Start a project", "/contact"]}
        b={["View my projects", "/projects"]}
      />
    </>
  );
}
