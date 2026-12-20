"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Github, Linkedin, Mail, GraduationCap } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  HERO_ACTIONS,
  HERO_CONTENT,
  RECENT_HIGHLIGHT,
  type HeroAction,
  type HeroSummarySegment,
} from "@/data/homepage-content";
import { PublicationList } from "@/components/ui/publication-list";
import { NewsList } from "@/components/ui/news-list";
import { ExperienceList } from "@/components/ui/experience-list";
import { EducationList } from "@/components/ui/education-list";
import { HonorsList } from "@/components/ui/honors-list";
import { IndustryInnovationList } from "@/components/ui/industry-innovation-list";
import { FloatingSectionNav } from "@/components/ui/floating-section-nav";

const panelClass =
  "relative overflow-hidden rounded-[30px] border border-rule bg-white/60 shadow-[0_30px_120px_rgba(24,44,38,0.07)] backdrop-blur-xl";
const SECTION_NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "news", label: "News" },
  { id: "publications", label: "Publications" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "patents", label: "Patents" },
  { id: "honors", label: "Honors" },
] as const;
const DESKTOP_SECTION_NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "news", label: "News" },
  { id: "publications", label: "Publications" },
  { id: "experience-education", label: "Experience / Education" },
  { id: "patents-honors", label: "Patents / Honors" },
] as const;

function ActionIcon({ kind }: { kind: HeroAction["kind"] }) {
  if (kind === "linkedin") return <Linkedin size={20} aria-hidden="true" />;

  if (kind === "cv") {
    return (
      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 2h12l6 6v14H3z M15 2v6h6" />
        <path d="M10 12a2 2 0 0 0-3 1.7v2.6a2 2 0 0 0 3 1.7M13 12l2 6 2-6" />
      </svg>
    );
  }

  const Icon = { scholar: GraduationCap, email: Mail, github: Github }[kind];
  return (
    <span aria-hidden="true" className="relative inline-grid size-5 shrink-0 place-items-center">
      <Icon size={17} strokeWidth={6} />
      <Icon size={17} className="absolute text-white" strokeWidth={2} />
    </span>
  );
}

function SectionShell({
  id,
  eyebrow,
  title,
  description,
  children,
  className,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={cn(
        panelClass,
        "scroll-mt-6 flex h-full flex-col p-5 sm:scroll-mt-8 sm:p-6",
        className,
      )}
    >
      <div className="mb-5 space-y-3">
        {eyebrow && (
          <p className="text-[0.68rem] uppercase tracking-[0.28em] text-muted">
            {eyebrow}
          </p>
        )}
        <div className="space-y-2">
          <h2 className="text-xl font-semibold tracking-[-0.03em] text-ink sm:text-2xl">
            {title}
          </h2>
          {description && (
            <p className="max-w-2xl text-sm leading-relaxed text-muted">
              {description}
            </p>
          )}
        </div>
      </div>
      {children}
    </section>
  );
}

function PortraitMotif() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        className="absolute -right-12 -top-8 h-40 w-40 rounded-full border border-forest/15"
        animate={{ y: [0, -10, 0], rotate: [0, 8, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute left-3 top-10 h-24 w-24 rounded-full border border-forest/15"
        animate={{ y: [0, 8, 0], x: [0, 4, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -bottom-8 left-10 h-28 w-28 rounded-full bg-forest/10 blur-3xl"
        animate={{ scale: [1, 1.08, 1] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute right-8 top-20 h-32 w-32 rounded-full bg-forest/10 blur-3xl"
        animate={{ scale: [1, 1.06, 1], y: [0, -8, 0] }}
        transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
      />
      <svg
        className="absolute inset-0 h-full w-full text-forest/15"
        viewBox="0 0 420 420"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M66 286C117 203 202 157 305 137"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
          strokeDasharray="4 10"
        />
        <path
          d="M94 88C159 116 238 124 326 112"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
          strokeDasharray="6 12"
        />
        <circle cx="100" cy="88" r="4" fill="var(--color-forest)" />
        <circle cx="305" cy="137" r="4" fill="var(--color-forest)" />
        <circle cx="66" cy="286" r="4" fill="var(--color-forest)" />
        <circle cx="326" cy="112" r="4" fill="var(--color-forest)" />
      </svg>
    </div>
  );
}

function MiniPortrait() {
  return (
    <div className="relative h-28 w-28 overflow-hidden rounded-[28px] border border-rule bg-white sm:h-32 sm:w-32">
      <PortraitMotif />
      <Image
        src="/bkb.png"
        alt="Portrait of Bhiman Kumar Baghel"
        width={240}
        height={240}
        className="relative h-full w-full object-cover"
        priority
      />
    </div>
  );
}

function HeroActionLink({ action }: { action: HeroAction }) {
  const opensNewTab =
    action.external || action.href.startsWith("http") || action.href.endsWith(".pdf");

  return (
    <a
      href={action.href}
      target={opensNewTab ? "_blank" : undefined}
      rel={opensNewTab ? "noopener noreferrer" : undefined}
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3 py-2 text-sm font-medium transition-colors",
        action.kind === "cv"
          ? "border-forest bg-forest text-white hover:bg-ink"
          : "border-rule bg-white text-ink hover:border-forest hover:text-ink",
      )}
    >
      <ActionIcon kind={action.kind} />
      <span>{action.label}</span>
    </a>
  );
}

function HighlightLinkIcon({ label }: { label: string }) {
  if (label === "GitHub") {
    return <Github className="h-3.5 w-3.5" />;
  }

  return <ArrowUpRight className="h-3.5 w-3.5" />;
}

function SummarySegment({ segment }: { segment: HeroSummarySegment }) {
  if (!segment.accent) {
    return <span>{segment.text}</span>;
  }

  const accentClass =
    segment.accent === "cyan"
      ? "font-medium text-forest"
      : "font-medium text-forest";

  return <span className={accentClass}>{segment.text}</span>;
}

function SummaryText({ segments }: { segments: HeroSummarySegment[] }) {
  return (
    <>
      {segments.map((segment) => (
        <SummarySegment
          key={`${segment.text}-${segment.accent ?? "plain"}`}
          segment={segment}
        />
      ))}
    </>
  );
}

function splitSegmentsAtFirstSentence(segments: HeroSummarySegment[]) {
  const intro: HeroSummarySegment[] = [];
  const rest: HeroSummarySegment[] = [];
  let sentenceEnded = false;

  for (const segment of segments) {
    if (sentenceEnded) {
      rest.push(segment);
      continue;
    }

    const periodIndex = segment.text.indexOf(".");

    if (periodIndex === -1) {
      intro.push(segment);
      continue;
    }

    const introText = segment.text.slice(0, periodIndex + 1);
    const restText = segment.text.slice(periodIndex + 1);

    if (introText) {
      intro.push({ ...segment, text: introText });
    }

    if (restText) {
      rest.push({ ...segment, text: restText });
    }

    sentenceEnded = true;
  }

  return { intro, rest };
}

function ResearchHighlightCard() {
  return (
    <SectionShell
      eyebrow="Research Highlight"
      title={RECENT_HIGHLIGHT.title}
      className="h-full bg-mint"
    >
      <div className="flex flex-col gap-5">
        <p className="text-sm leading-relaxed text-muted">
          {RECENT_HIGHLIGHT.authors.map((author, index) => (
            <span key={author}>
              {index > 0 ? ", " : ""}
              <span
                className={
                  author === HERO_CONTENT.name ? "font-semibold text-ink" : undefined
                }
              >
                {author}
              </span>
            </span>
          ))}
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <div className="venue-badge uppercase">
            {RECENT_HIGHLIGHT.venue}
          </div>
          {RECENT_HIGHLIGHT.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-rule bg-forest/5 px-3 py-2 text-xs font-medium text-ink transition-colors hover:border-forest/30 hover:bg-forest/10 hover:text-ink"
            >
              <HighlightLinkIcon label={link.label} />
              {link.label}
            </a>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-2">
          {RECENT_HIGHLIGHT.stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-[18px] border border-rule bg-ivory px-3 py-3"
            >
              <p className="text-lg font-semibold tracking-[-0.03em] text-forest">
                {stat.value}
              </p>
              <p className="mt-1 text-[0.64rem] uppercase leading-relaxed tracking-[0.14em] text-muted">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
        <div className="overflow-hidden rounded-[24px] border border-rule bg-white">
          <Image
            src={RECENT_HIGHLIGHT.image}
            alt={RECENT_HIGHLIGHT.imageAlt}
            width={1120}
            height={620}
            priority
            className="h-auto w-full object-contain object-center"
          />
        </div>
      </div>
    </SectionShell>
  );
}

export function EditorialHomepage() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <div className="relative mx-auto max-w-[1560px] px-4 pb-24 pt-6 sm:px-6 sm:pb-28 sm:pt-10 lg:px-10 lg:pb-32 lg:pt-12">
        <motion.section
          id="about"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="grid scroll-mt-6 items-stretch gap-6 sm:scroll-mt-8 xl:grid-cols-[minmax(0,1.58fr)_minmax(360px,0.98fr)]"
        >
          <div className={cn(panelClass, "h-full p-6 sm:p-8 lg:p-10")}>
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-forest/35 to-transparent" />
            <div className="space-y-8">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                <div className="space-y-4">
                  <p className="text-[0.7rem] uppercase tracking-[0.3em] text-muted">
                    {HERO_CONTENT.eyebrow}
                  </p>
                  <div className="space-y-3">
                    <h1 className="max-w-4xl text-4xl font-semibold tracking-[-0.05em] text-ink sm:text-5xl lg:text-[4.25rem] lg:leading-[0.96]">
                      {HERO_CONTENT.name}
                    </h1>
                    <div className="space-y-1 text-base text-ink sm:text-lg">
                      <p>
                        {HERO_CONTENT.role},{" "}
                        <a
                          href={HERO_CONTENT.institutionUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-forest underline decoration-forest/25 underline-offset-4 transition-colors hover:text-ink"
                        >
                          {HERO_CONTENT.institution}
                        </a>
                      </p>
                      <p>
                        Advised by{" "}
                        <a
                          href={HERO_CONTENT.advisorUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-forest underline decoration-forest/20 underline-offset-4 transition-colors hover:text-ink"
                        >
                          {HERO_CONTENT.advisor}
                        </a>
                      </p>
                    </div>
                  </div>
                </div>
                <div className="hidden shrink-0 sm:block sm:pt-2">
                  <MiniPortrait />
                </div>
              </div>

              <div className="max-w-3xl space-y-4 text-base leading-relaxed text-muted sm:text-[1.05rem]">
                {HERO_CONTENT.summary.map((paragraph, index) => {
                  const paragraphKey = paragraph.segments
                    .map((segment) => segment.text)
                    .join("");

                  if (index === 0) {
                    const { intro: mobileIntro, rest: mobileRest } =
                      splitSegmentsAtFirstSentence(paragraph.segments);

                    return (
                      <div key={paragraphKey} className="space-y-4">
                        <div className="flex items-start gap-4 sm:hidden">
                          <div className="shrink-0">
                            <MiniPortrait />
                          </div>
                          <p className="min-w-0 flex-1">
                            <SummaryText segments={mobileIntro} />
                          </p>
                        </div>
                        <p className="hidden sm:block">
                          <SummaryText segments={paragraph.segments} />
                        </p>
                        {mobileRest.length > 0 ? (
                          <p className="sm:hidden">
                            <SummaryText segments={mobileRest} />
                          </p>
                        ) : null}
                      </div>
                    );
                  }

                  return (
                    <p key={paragraphKey}>
                      <SummaryText segments={paragraph.segments} />
                    </p>
                  );
                })}
              </div>

              <div className="flex flex-wrap gap-3">
                {HERO_ACTIONS.map((action) => (
                  <HeroActionLink key={action.label} action={action} />
                ))}
              </div>
            </div>
          </div>

          <motion.aside
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="h-full"
          >
            <ResearchHighlightCard />
          </motion.aside>
        </motion.section>

        <div className="mt-6 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32, delay: 0.16 }}
          >
            <SectionShell
              id="news"
              title="News"
            >
              <NewsList />
            </SectionShell>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32, delay: 0.2 }}
          >
            <SectionShell
              id="publications"
              title="Publications"
              className="p-5 sm:p-7"
            >
              <PublicationList />
            </SectionShell>
          </motion.div>

          <div
            id="experience-education"
            className="grid scroll-mt-6 items-stretch gap-6 sm:scroll-mt-8 xl:grid-cols-2"
          >
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, delay: 0.24 }}
              className="h-full"
            >
              <SectionShell
                id="experience"
                title="Experience"
              >
                <ExperienceList />
              </SectionShell>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, delay: 0.28 }}
              className="h-full"
            >
              <SectionShell
                id="education"
                title="Education"
                description="Training, degrees, and academic mentorship across institutions."
              >
                <EducationList />
              </SectionShell>
            </motion.div>
          </div>

          <div
            id="patents-honors"
            className="grid scroll-mt-6 gap-6 sm:scroll-mt-8 xl:grid-cols-2"
          >
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, delay: 0.32 }}
            >
              <SectionShell
                id="patents"
                title="Patents"
              >
                <IndustryInnovationList />
              </SectionShell>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, delay: 0.36 }}
            >
              <SectionShell
                id="honors"
                title="Honors"
              >
                <HonorsList />
              </SectionShell>
            </motion.div>
          </div>
        </div>
      </div>
      <FloatingSectionNav
        items={[...SECTION_NAV_ITEMS]}
        desktopItems={[...DESKTOP_SECTION_NAV_ITEMS]}
        heroId="about"
      />
    </main>
  );
}
