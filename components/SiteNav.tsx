"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, Send, X } from "lucide-react";
import Brand from "./Brand";
import { portfolio } from "@/data/portfolio";
import { links } from "@/data/nav";

function Clock() {
  const [t, setT] = useState("--:--:--");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: portfolio.timezone,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    const tick = () => setT(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="x-clock" title="Live local time">
      <i className="live-dot" />
      LIVE · {portfolio.location.toUpperCase()} <b>{t}</b>
    </span>
  );
}

export default function SiteNav() {
  const path = usePathname();
  const [open, setOpen] = useState(false),
    [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const sx = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  useEffect(() => {
    const f = () => setScrolled(scrollY > 20);
    f();
    addEventListener("scroll", f, { passive: true });
    return () => removeEventListener("scroll", f);
  }, []);
  useEffect(() => {
    setOpen(false);
  }, [path]);
  const on = (href: string) =>
    href === "/" ? path === "/" : path.startsWith(href);

  return (
    <>
      <motion.div className="x-progress" style={{ scaleX: sx }} />
      <header className={`x-header ${scrolled ? "scrolled" : ""}`}>
        <div className="in">
          <Link className="brand" href="/">
            <Brand />
          </Link>
          <Clock />
          <nav className="x-nav" aria-label="Main">
            {links.map(([label, href]) => (
              <Link
                key={href}
                href={href}
                className={`l ${on(href) ? "on" : ""}`}
              >
                {on(href) && (
                  <motion.span
                    layoutId="pill"
                    className="x-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span>{label}</span>
              </Link>
            ))}
            <Link className="x-cta" href="/contact">
              <Send size={15} /> Hire Me
            </Link>
          </nav>
          <button
            className="burger"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
        <AnimatePresence>
          {open && (
            <motion.div
              className="x-mobile"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              {links.map(([label, href]) => (
                <Link key={href} href={href} className={on(href) ? "on" : ""}>
                  {label}
                </Link>
              ))}
              <Link className="x-cta" href="/contact">
                <Send size={15} /> Hire Me
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
