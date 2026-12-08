import { ArrowUpRight, Github } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { Tilt } from "./ui";

export default function ProjectCard({ p }: { p: Project }) {
  return (
    <Tilt className="x-card proj">
      <div className="preview">
        <div className="win">
          <i />
          <i />
          <i />
        </div>
        <div className="code">
          <s />
          <s />
          <s />
          <s />
        </div>
        <span className="cat">{p.category}</span>
      </div>
      <span className="eyebrow-mono">{p.type}</span>
      <h3>{p.name}</h3>
      <p>{p.description}</p>
      <div className="tags">
        {p.stack.map((t) => (
          <span key={t}>{t}</span>
        ))}
      </div>
      <div className="actions">
        {p.demo && (
          <a href={p.demo} target="_blank" rel="noreferrer">
            Live demo <ArrowUpRight size={14} />
          </a>
        )}
        {p.code && (
          <a href={p.code} target="_blank" rel="noreferrer">
            <Github size={14} /> Source code
          </a>
        )}
        {!p.demo && !p.code && <span className="soon">link coming soon</span>}
      </div>
    </Tilt>
  );
}
