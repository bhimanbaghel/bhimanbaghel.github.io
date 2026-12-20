"use client";

import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  IconArrowUpRight,
  IconChevronLeft,
  IconChevronRight,
  IconBrandYoutube,
  IconSparkles,
} from "@tabler/icons-react";
import { cn } from "@/lib/utils";
import {
  PUBLICATIONS,
  type Publication,
  type PublicationCategory,
} from "@/data/publications";

export type Category = "All" | PublicationCategory;

const categories: Category[] = [
  "All",
  "Reasoning",
  "Mechanistic Interpretability",
  "AI Fairness",
  "Conversational AI",
  "AI Creativity",
];

function getPublicationYear(publication: Publication) {
  const match = publication.venue.match(/\b(19|20)\d{2}\b/);
  return match ? match[0] : "Earlier";
}

function getVenueLabel(publication: Publication) {
  if (publication.format === "Findings") {
    return `Findings of ${publication.venue}`;
  }

  if (publication.workshop) {
    return `${publication.workshop} at ${publication.venue}`;
  }

  return publication.venue;
}

function renderAuthors(authors: string) {
  return authors.split(", ").map((author, index, arr) => (
    <React.Fragment key={`${author}-${index}`}>
      {author.includes("Bhiman Kumar Baghel") ? (
        <strong className="font-medium text-ink">{author}</strong>
      ) : (
        <span>{author}</span>
      )}
      {index < arr.length - 1 && ", "}
    </React.Fragment>
  ));
}

function PublicationCard({
  publication,
  expanded,
  onToggle,
}: {
  publication: Publication;
  expanded: boolean;
  onToggle: () => void;
}) {
  const venueLabel = getVenueLabel(publication);
  const hasImage = Boolean(publication.image);

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.24 }}
      className="rounded-[26px] border border-rule bg-white p-4 shadow-[0_18px_60px_rgba(24,44,38,0.07)] backdrop-blur-xl"
    >
      <div
        className={cn(
          "flex flex-col gap-4",
          hasImage &&
            "lg:grid lg:grid-cols-[240px_minmax(0,1fr)] lg:items-stretch lg:gap-5",
        )}
      >
        {hasImage ? (
          <div className="order-last overflow-hidden rounded-[22px] border border-rule bg-white shadow-[0_18px_50px_rgba(24,44,38,0.07)] lg:order-none lg:flex lg:h-full lg:min-h-[12rem] lg:items-center lg:justify-center lg:p-3">
            <Image
              src={publication.image!}
              alt={publication.imageAlt ?? `${publication.title} figure`}
              width={960}
              height={540}
              className="h-52 w-full object-contain object-center lg:h-full"
            />
          </div>
        ) : null}

        <div className="flex flex-col gap-4">
          <div className="space-y-3">
            <div className="space-y-2">
              <h3 className="text-lg font-semibold leading-tight text-ink">
                {publication.title}
              </h3>
              {publication.authors && (
                <p className="text-sm leading-relaxed text-muted">
                  {renderAuthors(publication.authors)}
                </p>
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              <span className="venue-badge uppercase">{venueLabel}</span>
              <span className="rounded-full border border-forest/20 bg-forest/10 px-3 py-1 text-[0.68rem] uppercase tracking-[0.22em] text-forest">
                {publication.category}
              </span>
              {publication.isNew && (
                <span className="inline-flex items-center gap-1 rounded-full border border-forest/20 bg-forest/10 px-3 py-1 text-[0.68rem] uppercase tracking-[0.22em] text-forest">
                  <IconSparkles className="h-3.5 w-3.5" />
                  New
                </span>
              )}
              {publication.link ? (
                <a
                  href={publication.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-forest/20 bg-forest/10 px-3 py-1.5 text-xs font-medium text-forest transition-colors hover:border-forest/35 hover:bg-forest/16"
                >
                  Paper
                  <IconArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ) : (
                <span className="inline-flex items-center rounded-full border border-forest/20 bg-forest/10 px-3 py-1.5 text-xs font-medium text-forest">
                  Paper coming soon
                </span>
              )}
              {publication.talkLink && (
                <a
                  href={publication.talkLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-red-400/20 bg-red-400/10 px-3 py-1.5 text-xs font-medium text-red-800 transition-colors hover:border-red-400/35 hover:bg-red-400/16"
                >
                  Talk
                  <IconBrandYoutube className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>

          {publication.abstract && (
            <div
              className={cn(
                "rounded-[20px] border border-rule bg-ivory px-4 py-3",
                hasImage && "hidden lg:block",
              )}
            >
              <p
                className={cn(
                  "text-sm leading-relaxed text-muted",
                  !expanded && "line-clamp-3 lg:line-clamp-none",
                )}
              >
                {publication.abstract}
              </p>
              <button
                onClick={onToggle}
                className="mt-3 text-xs font-medium uppercase tracking-[0.2em] text-forest transition-colors hover:text-ink lg:hidden"
              >
                {expanded ? "Show less" : "Show more"}
              </button>
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export const PublicationList = () => {
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [expandedAbstracts, setExpandedAbstracts] = useState<
    Record<number, boolean>
  >({});

  const filtered =
    activeCategory === "All"
      ? PUBLICATIONS
      : PUBLICATIONS.filter(
          (publication) => publication.category === activeCategory,
        );

  const groupedPublications = filtered.reduce<
    Array<{
      year: string;
      items: Array<{ publication: Publication; index: number }>;
    }>
  >((groups, publication, index) => {
    const year = getPublicationYear(publication);
    const lastGroup = groups[groups.length - 1];

    if (lastGroup && lastGroup.year === year) {
      lastGroup.items.push({ publication, index });
      return groups;
    }

    groups.push({
      year,
      items: [{ publication, index }],
    });

    return groups;
  }, []);

  const strip = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const row = strip.current!;
    function update() {
      const start = row.scrollLeft <= 1;
      const end = row.scrollLeft + row.clientWidth >= row.scrollWidth - 1;
      setEdges((prev) =>
        prev.start === start && prev.end === end ? prev : { start, end },
      );
    }
    const observer = new ResizeObserver(update);
    observer.observe(row);
    for (const child of row.children) observer.observe(child);
    row.addEventListener("scroll", update);
    return () => {
      observer.disconnect();
      row.removeEventListener("scroll", update);
    };
  }, []);

  function topic(category: Category) {
    const count =
      category === "All"
        ? PUBLICATIONS.length
        : PUBLICATIONS.filter(
            (publication) => publication.category === category,
          ).length;

    return (
      <button
        key={category}
        aria-pressed={activeCategory === category}
        onClick={() => setActiveCategory(category)}
        className={cn(
          "shrink-0 rounded-full border px-2 sm:px-3 py-2 text-xs font-medium tracking-normal sm:tracking-[0.16em] transition focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/50",
          activeCategory === category
            ? "border-forest/35 bg-forest/12 text-forest"
            : "border-rule bg-forest/5 text-muted hover:border-rule hover:text-ink",
        )}
      >
        {category}
        <span className="ml-1 text-[0.68rem] text-muted sm:ml-2">({count})</span>
      </button>
    );
  }

  function arrow(direction: -1 | 1) {
    if (edges.start && edges.end) return null;
    const left = direction === -1;
    const Icon = left ? IconChevronLeft : IconChevronRight;
    return (
      <button
        aria-label={left ? "Scroll topics left" : "Scroll topics right"}
        disabled={left ? edges.start : edges.end}
        className="grid size-8 shrink-0 place-items-center rounded-full border border-rule bg-white text-forest enabled:hover:bg-mint disabled:opacity-35"
        onClick={() => {
          const row = strip.current!;
          row.scrollBy({ left: direction * row.clientWidth * 0.85 });
        }}
      >
        <Icon size={18} aria-hidden="true" />
      </button>
    );
  }

  return (
    <div className="space-y-5">
      <div
        role="group"
        aria-label="Publication topics"
        className="relative flex items-center gap-1 whitespace-nowrap pt-5 sm:gap-2 sm:pt-0"
      >
        <span className="absolute top-0 text-[0.72rem] uppercase text-muted sm:static sm:mr-2">
          Topics
        </span>
        {topic("All")}
        {arrow(-1)}
        <div
          ref={strip}
          className="flex min-w-0 gap-2 overflow-x-auto py-1 sm:px-1 motion-safe:scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {categories.slice(1).map(topic)}
        </div>
        {arrow(1)}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.2 }}
          className="custom-scroll max-h-[52rem] space-y-8 overflow-y-auto pr-2 sm:max-h-[56rem] lg:max-h-[58rem]"
          style={{ scrollbarGutter: "stable" }}
        >
          {groupedPublications.map((group) => (
            <div key={group.year} className="space-y-4">
              <div className="flex items-center gap-4">
                <span className="shrink-0 text-sm font-semibold uppercase tracking-[0.24em] text-ink">
                  {group.year}
                </span>
                <div className="h-px flex-1 bg-gradient-to-r from-forest/18 via-forest/25 to-transparent" />
              </div>

              {group.items.map(({ publication, index }) => (
                <PublicationCard
                  key={`${publication.title}-${index}`}
                  publication={publication}
                  expanded={Boolean(expandedAbstracts[index])}
                  onToggle={() =>
                    setExpandedAbstracts((current) => ({
                      ...current,
                      [index]: !current[index],
                    }))
                  }
                />
              ))}
            </div>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
