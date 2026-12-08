"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  Bot,
  BookOpen,
  Check,
  Cloud,
  Code2,
  Coffee,
  Copy,
  Cpu,
  Database,
  FileText,
  GitBranch,
  Github,
  GraduationCap,
  LayoutTemplate,
  Mail,
  PenTool,
  Atom,
  Figma,
  RefreshCw,
  Terminal,
  Triangle,
  Workflow,
  Wrench,
  Globe,
  Smartphone,
  Layers,
} from "lucide-react";

const ICONS = {
  grad: GraduationCap,
  bot: Bot,
  code: Code2,
  refresh: RefreshCw,
  cpu: Cpu,
  java: Coffee,
  layout: LayoutTemplate,
  pen: PenTool,
  react: Atom,
  next: Triangle,
  database: Database,
  git: GitBranch,
  github: Github,
  terminal: Terminal,
  cloud: Cloud,
  figma: Figma,
  workflow: Workflow,
  file: FileText,
  book: BookOpen,
  wrench: Wrench,
  web: Globe,
  mobile: Smartphone,
  design: Layers,
  mail: Mail,
} as const;
export function Ico({ name, size = 22 }: { name: string; size?: number }) {
  const I = ICONS[name as keyof typeof ICONS] ?? Code2;
  return <I size={size} />;
}

const reduced = () =>
  typeof window !== "undefined" &&
  matchMedia("(prefers-reduced-motion:reduce)").matches;

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.65, delay, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function PageTitle({
  label,
  title,
  lead,
}: {
  label: string;
  title: string;
  lead?: string;
}) {
  const words = title.split(" "),
    last = words.pop();
  return (
    <div className="x-title">
      <span className="eyebrow-mono">// {label}</span>
      <h1>
        {words.join(" ")} <em>{last}</em>
      </h1>
      {lead && <p>{lead}</p>}
    </div>
  );
}

export function Tilt({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect(),
      x = (e.clientX - r.left) / r.width,
      y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--mx", x * 100 + "%");
    el.style.setProperty("--my", y * 100 + "%");
    el.style.setProperty("--rx", (0.5 - y) * 7 + "deg");
    el.style.setProperty("--ry", (x - 0.5) * 7 + "deg");
  };
  const leave = () => {
    ref.current?.style.setProperty("--rx", "0deg");
    ref.current?.style.setProperty("--ry", "0deg");
  };
  return (
    <div
      ref={ref}
      className={`x-tilt ${className}`}
      onPointerMove={move}
      onPointerLeave={leave}
    >
      {children}
    </div>
  );
}

export function Scramble({ text }: { text: string }) {
  const [out, setOut] = useState(text);
  useEffect(() => {
    if (reduced()) return;
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ01<>/{}#";
    let f = 0;
    const total = 30;
    const id = setInterval(() => {
      f++;
      setOut(
        text
          .split("")
          .map((c, i) =>
            c === " " || i < (f / total) * text.length
              ? c
              : chars[Math.floor(Math.random() * chars.length)],
          )
          .join(""),
      );
      if (f >= total) clearInterval(id);
    }, 45);
    return () => clearInterval(id);
  }, [text]);
  return <span aria-label={text}>{out}</span>;
}

export function Counter({ to, pad = 0 }: { to: number; pad?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    if (reduced()) {
      setV(to);
      return;
    }
    const t0 = performance.now();
    let raf = 0;
    const step = (t: number) => {
      const p = Math.min((t - t0) / 1300, 1);
      setV(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);
  return <span ref={ref}>{String(v).padStart(pad, "0")}</span>;
}

export function CopyButton({
  text,
  label = "Copy email",
}: {
  text: string;
  label?: string;
}) {
  const [ok, setOk] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setOk(true);
      setTimeout(() => setOk(false), 1600);
    } catch {}
  };
  return (
    <button className="x-btn ghost" type="button" onClick={copy}>
      {ok ? <Check size={16} /> : <Copy size={16} />} {ok ? "Copied" : label}
    </button>
  );
}
