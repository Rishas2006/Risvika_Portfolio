import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./ui";

type L = [string, string];
const A = ({ to, cls }: { to: L; cls: string }) =>
  to[1].startsWith("http") ? (
    <a className={cls} href={to[1]} target="_blank" rel="noreferrer">
      {to[0]} <ArrowUpRight size={16} />
    </a>
  ) : (
    <Link className={cls} href={to[1]}>
      {to[0]} <ArrowUpRight size={16} />
    </Link>
  );

export default function CTA({
  eyebrow,
  title,
  text,
  a,
  b,
}: {
  eyebrow: string;
  title: string;
  text: string;
  a: L;
  b: L;
}) {
  return (
    <section className="sec wrap">
      <Reveal>
        <div className="x-cta-box">
          <span className="eyebrow-mono">{eyebrow}</span>
          <h2>{title}</h2>
          <p>{text}</p>
          <div className="row center">
            <A to={a} cls="x-btn light" />
            <A to={b} cls="x-btn outline" />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
