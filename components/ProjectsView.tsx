"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import ProjectCard from "./ProjectCard";

export default function ProjectsView() {
  const cats = [
    "All",
    ...Array.from(new Set(portfolio.projects.map((p) => p.category))),
  ];
  const [f, setF] = useState("All");
  const list = portfolio.projects.filter(
    (p) => f === "All" || p.category === f,
  );
  return (
    <>
      <div className="fchips" role="tablist">
        {cats.map((c) => (
          <button
            key={c}
            role="tab"
            aria-selected={f === c}
            className={f === c ? "on" : ""}
            onClick={() => setF(c)}
          >
            {c}
          </button>
        ))}
      </div>
      <motion.div layout className="grid g3">
        <AnimatePresence mode="popLayout">
          {list.map((p) => (
            <motion.div
              layout
              key={p.name}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.35 }}
            >
              <ProjectCard p={p} />
            </motion.div>
          ))}
        </AnimatePresence>
        <div className="x-card more">
          <Plus size={28} />
          <h3>More coming soon</h3>
          <p>New projects will appear here as I build them.</p>
        </div>
      </motion.div>
    </>
  );
}
