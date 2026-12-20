"use client";

import { motion } from "framer-motion";
import { IconArrowUpRight, IconCertificate } from "@tabler/icons-react";
import { INDUSTRY_INNOVATION } from "@/data/industry-innovation";

export function IndustryInnovationList() {
  return (
    <div className="space-y-3">
      {INDUSTRY_INNOVATION.map((item, index) => (
        <motion.a
          key={`${item.applicationNo}-${index}`}
          href={item.link}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, delay: index * 0.04 }}
          className="group block rounded-[22px] border border-rule bg-white p-4 transition-colors hover:border-forest/20 hover:bg-white"
        >
          <div className="flex items-start justify-between gap-3">
            <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink text-amber-300">
              <IconCertificate aria-hidden="true" className="h-6 w-6" />
            </span>
            <h3 className="flex-1 text-sm font-medium leading-relaxed text-ink">
              {item.title}
            </h3>
            <IconArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
          </div>
          <p className="mt-3 text-xs uppercase tracking-[0.2em] text-muted">
            {item.organization} • {item.applicationNo}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            {item.description}
          </p>
        </motion.a>
      ))}
    </div>
  );
}
