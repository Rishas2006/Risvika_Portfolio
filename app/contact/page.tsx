import { Suspense } from "react";
import { ArrowUpRight } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { CopyButton, PageTitle, Reveal, Tilt } from "@/components/ui";
import { contacts } from "@/data/contacts";
import { portfolio as p } from "@/data/portfolio";

export default function Contact() {
  return (
    <section className="sec wrap">
      <PageTitle
        label="Say hello"
        title="Let's Connect"
        lead="Send me a message right here, or reach me on any channel below."
      />
      <div className="contact-layout">
        <Reveal>
          <Suspense fallback={<div className="x-card cform cskel" />}>
            <ContactForm />
          </Suspense>
        </Reveal>
        <div className="stack">
          {contacts.map(({ label, value, href, Icon }, i) => (
            <Reveal key={label} delay={i * 0.06}>
              <Tilt className="x-card">
                <a
                  className="cardlink c"
                  href={href}
                  target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noreferrer"
                >
                  <div className="ico">
                    <Icon size={22} />
                  </div>
                  <div className="ctext">
                    <h3>{label}</h3>
                    <p>{value}</p>
                  </div>
                  <ArrowUpRight className="arrow" size={18} />
                </a>
              </Tilt>
            </Reveal>
          ))}
          <div className="row">
            <CopyButton text={p.email} />
          </div>
        </div>
      </div>
    </section>
  );
}
