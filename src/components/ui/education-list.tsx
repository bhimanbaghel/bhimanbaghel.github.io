"use client";

import React from "react";
import { OrganizationLogo } from "./organization-logo";
import { educationData } from "@/data/education";

export function EducationList() {
  return (
    <div role="region" aria-label="Education" className="space-y-3">
      {educationData.map((education) => (
        <article
          key={education.id}
          className="rounded-[22px] border border-rule bg-white p-4"
        >
          <div className="flex items-start gap-4">
            <OrganizationLogo src={education.logo} name={education.university} />

            <div className="min-w-0 flex-1">
              <h3 className="text-sm font-semibold leading-relaxed text-ink">
                {education.university}
              </h3>
              <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs uppercase tracking-[0.18em] text-muted">
                <span>{education.degree}</span>
                {education.gpa && <span>GPA {education.gpa}</span>}
              </div>
              <p className="mt-2 text-sm text-muted">{education.year}</p>
              {education.advisor && (
                <p className="mt-3 text-sm leading-relaxed text-ink">
                  Advisor: {education.advisor}
                </p>
              )}
              {education.thesis && (
                <p className="mt-3 text-sm leading-relaxed text-ink">
                  Thesis: {education.thesis}
                </p>
              )}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
