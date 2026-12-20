"use client";

import React, { useState } from "react";
import { OrganizationLogo } from "./organization-logo";
import { IconChevronDown, IconChevronUp } from "@tabler/icons-react";
import { cn } from "@/lib/utils";
import { experienceData } from "@/data/experience";

export function ExperienceList() {
  const [expandedDescriptions, setExpandedDescriptions] = useState<
    Record<number, boolean>
  >({});

  const toggleDescription = (index: number) => {
    setExpandedDescriptions((current) => ({
      ...current,
      [index]: !current[index],
    }));
  };

  return (
    <div
      role="region"
      aria-label="Research and Industry Experience"
      className="space-y-4"
    >
      {experienceData.map((experience, index) => (
        <article
          key={experience.id}
          className="rounded-[24px] border border-rule bg-white p-4 shadow-[0_18px_60px_rgba(24,44,38,0.07)]"
        >
          <div className="flex items-start gap-4">
            <OrganizationLogo src={experience.logo} name={experience.company} />

            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-base font-semibold text-ink">
                    {experience.company}
                  </h3>
                  <p className="mt-1 text-sm text-muted">
                    {experience.position}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs uppercase tracking-[0.18em] text-muted">
                    <span>{experience.duration}</span>
                    <span>{experience.location}</span>
                  </div>
                </div>
                <button
                  onClick={() => toggleDescription(index)}
                  aria-expanded={!!expandedDescriptions[index]}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-rule bg-forest/5 text-muted transition-colors hover:border-rule hover:text-ink"
                  aria-label={
                    expandedDescriptions[index]
                      ? "Hide description"
                      : "Show description"
                  }
                >
                  {expandedDescriptions[index] ? (
                    <IconChevronUp className="h-4 w-4" />
                  ) : (
                    <IconChevronDown className="h-4 w-4" />
                  )}
                </button>
              </div>

              <div
                className={cn(
                  "grid transition-[grid-template-rows] duration-300 ease-in-out",
                  expandedDescriptions[index]
                    ? "grid-rows-[1fr]"
                    : "grid-rows-[0fr]",
                )}
              >
                <div className="overflow-hidden">
                  <ul className="mt-4 space-y-2 border-t border-rule pt-4">
                    {experience.description.map((bullet, bulletIndex) => (
                      <li
                        key={bulletIndex}
                        className="flex items-start gap-2 text-sm leading-relaxed text-ink"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" />
                        <span>{bullet.replace("• ", "")}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
