import { BrainCircuit } from "lucide-react";
import CTA from "@/components/CTA";
import { Ico, PageTitle, Reveal, Tilt } from "@/components/ui";
import { portfolio as p } from "@/data/portfolio";

export default function Skills() {
  return (
    <>
      <section className="sec wrap">
        <PageTitle
          label="Toolkit"
          title="My Technical Skills"
          lead="The languages, frameworks and tools I use to design, build and ship real projects."
        />
        {p.skills.map((g) => (
          <Reveal key={g.group}>
            <h3 className="grp">{g.group}</h3>
            <div className="grid g4">
              {g.items.map((s) => (
                <Tilt className="x-card" key={s.name}>
                  <div className="ico">
                    <Ico name={s.icon} />
                  </div>
                  <h3>{s.name}</h3>
                  <p>{s.desc}</p>
                </Tilt>
              ))}
            </div>
          </Reveal>
        ))}
        <Reveal>
          <article className="ai-card">
            <div className="ico big">
              <BrainCircuit size={28} />
            </div>
            <div>
              <span className="eyebrow-mono">// Signature skill</span>
              <h3>{p.ai.title}</h3>
              <p>{p.ai.text}</p>
              <ol className="ai-steps">
                {p.ai.steps.map((s, i) => (
                  <li key={s}>
                    <b>{i + 1}</b>
                    {s}
                  </li>
                ))}
              </ol>
            </div>
          </article>
        </Reveal>
      </section>
      <section className="sec wrap">
        <Reveal>
          <div className="sec-head">
            <span className="eyebrow-mono">// Method</span>
            <h2>My learning approach</h2>
            <p>How I keep growing from a student into a professional.</p>
          </div>
          <div className="grid g3">
            {p.learning.map((l, i) => (
              <Tilt className="x-card" key={l.title}>
                <span className="num">0{i + 1}</span>
                <h3>{l.title}</h3>
                <p>{l.text}</p>
              </Tilt>
            ))}
          </div>
        </Reveal>
      </section>
      <CTA
        eyebrow="IN PRACTICE"
        title="See these skills in action"
        text="Take a look at the projects where I put them to work."
        a={["View projects", "/projects"]}
        b={["Contact me", "/contact"]}
      />
    </>
  );
}
