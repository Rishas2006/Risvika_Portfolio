import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/data/services";
import { Ico, Tilt } from "./ui";
// @ts-ignore - CSS side-effect import is handled by Next.js.
import "./extra.css";

export default function ServiceCard({
  s,
  i,
  compact = false,
}: {
  s: Service;
  i: number;
  compact?: boolean;
}) {
  return (
    <Tilt className="x-card svc">
      <span className="num">0{i + 1}</span>
      <div className="ico big">
        <Ico name={s.icon} size={26} />
      </div>
      <h3>{s.title}</h3>
      <p>{s.desc}</p>
      {!compact && (
        <ul className="ticks">
          {s.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      )}
      {!compact && (
        <div className="tags">
          {s.tech.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
      )}
      <Link
        className="more"
        href={`/contact?service=${encodeURIComponent(s.title)}`}
      >
        Start a project <ArrowUpRight size={15} />
      </Link>
    </Tilt>
  );
}
