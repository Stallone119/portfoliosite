"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Users } from "lucide-react";
import type { ExperienceItem } from "@/data/skills";

const icons = {
  work: Briefcase,
  education: GraduationCap,
  leadership: Users,
};

interface TimelineItemProps {
  item: ExperienceItem;
  index: number;
  isLast?: boolean;
}

export default function TimelineItem({ item, index, isLast }: TimelineItemProps) {
  const Icon = icons[item.type];
  const isEven = index % 2 === 0;

  return (
    <div className="relative">
      {/* Mobile layout: single column, left-aligned */}
      <div className="flex gap-4 md:hidden">
        <div className="flex flex-col items-center">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent text-primary">
            <Icon size={18} />
          </span>
          {!isLast && <span className="mt-1 w-px flex-1 bg-light" aria-hidden="true" />}
        </div>
        <div className="pb-10">
          <TimelineContent item={item} />
        </div>
      </div>

      {/* Desktop layout: alternating left/right around a center line */}
      <div className="hidden md:grid md:grid-cols-[1fr_auto_1fr] md:gap-6 md:pb-14">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="self-center text-right"
        >
          {isEven && <TimelineContent item={item} />}
        </motion.div>

        <div className="relative flex flex-col items-center self-stretch">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent text-primary">
            <Icon size={18} />
          </span>
          {!isLast && <span className="mt-1 w-px flex-1 bg-light" aria-hidden="true" />}
        </div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="self-center text-left"
        >
          {!isEven && <TimelineContent item={item} />}
        </motion.div>
      </div>
    </div>
  );
}

function TimelineContent({ item }: { item: ExperienceItem }) {
  return (
    <div>
      <p className="text-sm font-semibold text-accent">{item.period}</p>
      <h3 className="mt-1 text-lg font-bold text-primary">{item.title}</h3>
      <p className="text-sm font-medium text-secondary">{item.organization}</p>
      <p className="mt-2 text-sm text-foreground/70">{item.description}</p>
    </div>
  );
}
