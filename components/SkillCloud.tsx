"use client";

import { motion } from "framer-motion";
import { skillCategories } from "@/data/skills";

export default function SkillCloud() {
  return (
    <div className="grid gap-10 md:grid-cols-2">
      {skillCategories.map((group, groupIndex) => (
        <motion.div
          key={group.category}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: groupIndex * 0.05 }}
        >
          <h3 className="mb-4 text-lg font-bold text-secondary">{group.category}</h3>
          <div className="flex flex-wrap gap-2.5">
            {group.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-light bg-white px-4 py-2 text-sm font-medium text-primary shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:bg-accent/10"
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
