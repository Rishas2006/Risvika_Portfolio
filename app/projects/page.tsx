import CTA from "@/components/CTA";
import ProjectsView from "@/components/ProjectsView";
import { PageTitle } from "@/components/ui";

export default function Projects() {
  return (
    <>
      <section className="sec wrap">
        <PageTitle
          label="Projects"
          title="Selected Projects"
          lead="Academic, personal and experimental projects that show my journey through programming, databases and web development."
        />
        <ProjectsView />
      </section>
      <CTA
        eyebrow="LET'S CONNECT"
        title="Interested in working together?"
        text="If you have an idea or want to talk about any of these projects, I would love to hear from you."
        a={["Get in touch", "/contact"]}
        b={["Back to home", "/"]}
      />
    </>
  );
}
