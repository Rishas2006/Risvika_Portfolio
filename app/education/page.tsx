import { GraduationCap, Rocket } from "lucide-react";
import CTA from "@/components/CTA";
import { PageTitle, Reveal } from "@/components/ui";
import { portfolio as p } from "@/data/portfolio";

export default function Education() {
  return (
    <>
      <section className="sec wrap">
        <PageTitle
          label="Learning journey"
          title="My Education"
          lead="Qualifications that built my foundation, and the goal I am working towards."
        />
        <div className="tl">
          <Reveal>
            <article className="tl-item future">
              <span className="dot">
                <Rocket size={16} />
              </span>
              <span className="when">NEXT</span>
              <div>
                <h3>{p.future.title}</h3>
                <p>{p.future.text}</p>
              </div>
            </article>
          </Reveal>
          {p.education.map((e, i) => (
            <Reveal key={e.qualification} delay={i * 0.05}>
              <article className="tl-item">
                <span className="dot">
                  <GraduationCap size={16} />
                </span>
                <span className="when">{e.period}</span>
                <div>
                  <h3>{e.qualification}</h3>
                  <h4>{e.institution}</h4>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
      <CTA
        eyebrow="SEE THE RESULT"
        title="Learning, applied"
        text="See how these studies turn into working software."
        a={["View projects", "/projects"]}
        b={["My skills", "/skills"]}
      />
    </>
  );
}
