"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { contacts } from "@/data/contacts";
import { Scramble } from "./ui";

function TypeLine() {
  const [text, setText] = useState("");
  useEffect(() => {
    const ph = portfolio.typed;
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) {
      setText(ph[0]);
      return;
    }
    let pi = 0,
      ci = 0,
      del = false,
      t: ReturnType<typeof setTimeout>;
    const tick = () => {
      const w = ph[pi];
      ci += del ? -1 : 1;
      setText(w.slice(0, ci));
      let d = del ? 26 : 62;
      if (!del && ci === w.length) {
        del = true;
        d = 1500;
      } else if (del && ci === 0) {
        del = false;
        pi = (pi + 1) % ph.length;
        d = 320;
      }
      t = setTimeout(tick, d);
    };
    tick();
    return () => clearTimeout(t);
  }, []);
  return (
    <p className="typed">
      <span>&gt;</span> {text}
      <i className="caret" />
    </p>
  );
}

function Portrait() {
  const [ok, setOk] = useState(true);
  const art = useRef<HTMLDivElement>(null);
  const move = (e: React.PointerEvent) => {
    const r = e.currentTarget.getBoundingClientRect(),
      x = (e.clientX - r.left) / r.width - 0.5,
      y = (e.clientY - r.top) / r.height - 0.5;
    if (art.current)
      art.current.style.transform = `perspective(900px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg)`;
  };
  return (
    <div
      className="hero-art"
      onPointerMove={move}
      onPointerLeave={() => {
        if (art.current) art.current.style.transform = "";
      }}
    >
      <div className="orbit o1" />
      <div className="orbit o2" />
      <div className="tilt-art" ref={art}>
        <div className="portrait-frame">
          <div className="portrait-in">
            {ok && (
              <img
                className="portrait-img"
                src="/images/profile.jpg"
                alt={`${portfolio.name} profile`}
                onError={() => setOk(false)}
              />
            )}
            {!ok && (
              <>
                <span className="portrait-initials">{portfolio.shortName}</span>
                <span className="portrait-caption">
                  ADD YOUR PHOTO
                  <br />
                  /public/images/profile.jpg
                </span>
              </>
            )}
            <span className="scan" />
          </div>
        </div>
      </div>
      <div className="chip-ring" aria-hidden="true">
        {portfolio.orbit.map((t, i) => (
          <div
            className="chip"
            key={t}
            style={{
              ["--a" as string]: `${(360 / portfolio.orbit.length) * i}deg`,
            }}
          >
            <span>{t}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="hero wrap" id="home">
      <div className="hero-copy">
        <div className="badge">
          <span className="live-dot" />
          {portfolio.availability}
        </div>
        <p className="eyebrow-mono">Hello, I&apos;m</p>
        <h1 className="grad">
          <Scramble text={portfolio.name} />
        </h1>
        <h2 className="hero-Edu">{portfolio.Education}</h2>
        <h2 className="hero-role">{portfolio.role}</h2>
        <TypeLine />
        <p className="hero-intro">{portfolio.intro}</p>
        <div className="row">
          <Link className="x-btn primary" href="/projects">
            Explore my work <ArrowUpRight size={16} />
          </Link>
          <Link className="x-btn ghost" href="/contact">
            Contact me
          </Link>
        </div>
        <div className="mini-social">
          {contacts.slice(1, 5).map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
            >
              <Icon size={18} />
            </a>
          ))}
        </div>
      </div>
      <Portrait />
      <a className="scroll-cue" href="#explore" aria-label="Scroll down">
        <span className="mouse">
          <i />
        </span>
        <span>SCROLL</span>
      </a>
    </section>
  );
}
