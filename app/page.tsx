import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Hero from "@/components/Hero";
import CTA from "@/components/CTA";
import ProjectCard from "@/components/ProjectCard";
import ServiceCard from "@/components/ServiceCard";
import { services } from "@/data/services";
import { Counter, Ico, Reveal, Tilt } from "@/components/ui";
import { portfolio as p } from "@/data/portfolio";
import { contacts } from "@/data/contacts";

const explore = [
  ["About", "Who I am, what I study and how I think.", "/about", "grad"],
  ["Skills", "The languages and tools I build with.", "/skills", "code"],
  ["Services", "What I can build for you.", "/services", "web"],
  ["Projects", "Systems I have designed and built.", "/projects", "layout"],
  ["Education", "My qualifications and learning path.", "/education", "book"],
  ["Contact", "Ideas, opportunities or a simple hello.", "/contact", "mail"],
] as const;

export default function Home() {
  const tech = p.skills.reduce((n, g) => n + g.items.length, 0);
  const stats = [
    [p.projects.length, "Projects built"],
    [tech, "Tools & technologies"],
    [p.education.length, "Qualifications"],
  ] as const;
  return (
    <>
      <Hero />
      <div className="x-marq" aria-hidden="true">
        <div className="x-track">
          {[
            ...p.skills.flatMap((g) => g.items.map((i) => i.name)),
            ...p.skills.flatMap((g) => g.items.map((i) => i.name)),
          ].map((t, i) => (
            <b key={i}>{t}</b>
          ))}
        </div>
      </div>

      <section className="stats wrap">
        <Reveal className="stats-in">
          {stats.map(([n, l]) => (
            <div className="stat" key={l}>
              <strong>
                <Counter to={n} pad={2} />
              </strong>
              <span>{l}</span>
            </div>
          ))}
          <div className="stat">
            <strong>∞</strong>
            <span>Curiosity</span>
          </div>
        </Reveal>
      </section>

      <section className="sec wrap" id="explore">
        <Reveal>
          <div className="sec-head">
            <span className="eyebrow-mono">// Explore</span>
            <h2>Explore the portfolio</h2>
            <p>
              Every part of this site has its own page. Here is a quick guide.
            </p>
          </div>
          <div className="grid g3">
            {explore.map(([t, d, h, i], k) => (
              <Reveal key={h} delay={k * 0.06}>
                <Tilt className="x-card">
                  <Link className="cardlink" href={h}>
                    <div className="ico">
                      <Ico name={i} />
                    </div>
                    <h3>{t}</h3>
                    <p>{d}</p>
                    <span className="more">
                      Open {t.toLowerCase()} <ArrowUpRight size={15} />
                    </span>
                  </Link>
                </Tilt>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="sec wrap">
        <Reveal>
          <div className="sec-head">
            <span className="eyebrow-mono">// Services</span>
            <h2>How I can help</h2>
            <p>From the first idea to a live product.</p>
          </div>
          <div className="grid g3">
            {services.map((s, i) => (
              <ServiceCard key={s.title} s={s} i={i} compact />
            ))}
          </div>
          <div className="row">
            <Link className="x-btn ghost" href="/services">
              See all services <ArrowUpRight size={16} />
            </Link>
          </div>
        </Reveal>
      </section>

      <section className="sec wrap">
        <Reveal>
          <div className="sec-head">
            <span className="eyebrow-mono">// Featured</span>
            <h2>Featured projects</h2>
            <p>A preview of what I have been building and practising.</p>
          </div>
          <div className="grid g3">
            {p.projects.slice(0, 3).map((x) => (
              <ProjectCard key={x.name} p={x} />
            ))}
          </div>
          <div className="row">
            <Link className="x-btn ghost" href="/projects">
              View all projects <ArrowUpRight size={16} />
            </Link>
          </div>
        </Reveal>
      </section>

      <CTA
        eyebrow="LET'S CONNECT"
        title="Have an idea or want to collaborate?"
        text="I enjoy meeting people who care about technology. Say hello and let's talk."
        a={["Let's Talk", "/contact"]}
        b={["View GitHub profile", contacts[3].href]}
      />
    </>
  );
}
