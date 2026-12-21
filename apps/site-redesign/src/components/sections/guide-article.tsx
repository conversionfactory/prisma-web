import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { RoleKicker } from "@/components/brand/role-kicker";
import type { Guide, GuideBlock } from "@/data/guides";
import { cn } from "@/lib/utils";

// The head-term guide template: Supabase, Heroku and Render alternatives, and
// Firebase to PostgreSQL. Each one is a sourced, neutral article that leads
// with a direct answer and its first table, so it's built text-first: no hero
// art, no testimonials, nothing in front of the answer (per the briefs).
//
// Prose sits in a reading column. The comparison tables break out to the wider
// container, because five or six columns of sourced facts don't fit in 46rem.

const PROSE = "mx-auto w-full max-w-[46rem]";

// Inline markup used by the copy in data/guides.ts: **bold**, `code` and
// [label](href). Bold and link labels are parsed again, so a link can sit
// inside bold text and a label can be bold.
const TOKEN = /(\*\*.+?\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;

export function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(TOKEN).map((part, i) => {
        if (i % 2 === 0) return <Fragment key={i}>{part}</Fragment>;
        if (part.startsWith("**")) {
          return (
            <strong key={i} className="font-semibold text-foreground">
              <Rich text={part.slice(2, -2)} />
            </strong>
          );
        }
        if (part.startsWith("`")) {
          return (
            <code
              key={i}
              className="rounded-md border border-black/[0.06] bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground"
            >
              {part.slice(1, -1)}
            </code>
          );
        }
        const [, label, href] = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)!;
        const external = !/^https:\/\/www\.prisma\.io(\/|$)/.test(href) && !href.startsWith("/");
        return (
          <a
            key={i}
            href={href}
            {...(external && { target: "_blank", rel: "noopener noreferrer" })}
            className="spectrum-link font-medium text-foreground"
          >
            <Rich text={label} />
          </a>
        );
      })}
    </>
  );
}

// Plain text for structured data: markup stripped, links reduced to labels.
export function plainText(text: string) {
  return text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\*\*(.+?)\*\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1");
}

// The metaTitle already ends in "(2026)", so it skips the root layout's
// "| Prisma" template, and every page canonicalises to itself.
export function guideMetadata(guide: Guide): Metadata {
  return {
    title: { absolute: guide.seo.title },
    description: guide.seo.description,
    alternates: { canonical: guide.path },
    openGraph: {
      title: guide.seo.title,
      description: guide.seo.description,
      url: guide.path,
      type: "article",
    },
  };
}

function anchor(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function Heading({ children }: { children: string }) {
  return (
    <h2 id={anchor(children)} className={cn(PROSE, "scroll-mt-28 text-2xl leading-tight sm:text-[1.75rem]")}>
      {children}
    </h2>
  );
}

function Table({ block }: { block: Extract<GuideBlock, { type: "table" }> }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-black/[0.06] bg-card shadow-[0_1px_2px_rgba(21,21,21,0.04)]">
      <table className="w-full min-w-[60rem] border-collapse text-left text-sm leading-6">
        <thead>
          <tr className="border-b border-black/[0.06] bg-muted/50">
            {block.columns.map((column) => (
              <th key={column} scope="col" className="px-4 py-3 align-bottom font-semibold text-foreground">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {block.rows.map((row) => (
            <tr key={row[0]} className="border-b border-black/[0.06] last:border-0">
              {row.map((cell, i) =>
                i === 0 ? (
                  <th key={i} scope="row" className="w-[12%] px-4 py-3.5 align-top font-semibold text-foreground">
                    <Rich text={cell} />
                  </th>
                ) : (
                  <td key={i} className="px-4 py-3.5 align-top text-foreground/75">
                    <Rich text={cell} />
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const BODY = "text-base leading-7 text-foreground/80";

function Block({ block }: { block: GuideBlock }) {
  switch (block.type) {
    case "paragraph":
      return (
        <p className={cn(PROSE, BODY)}>
          <Rich text={block.text} />
        </p>
      );
    case "list": {
      const List = block.ordered ? "ol" : "ul";
      return (
        <List
          className={cn(
            PROSE,
            BODY,
            "flex flex-col gap-2.5 pl-5",
            block.ordered ? "list-decimal marker:font-semibold marker:text-foreground" : "list-disc marker:text-prism-cyan-500",
          )}
        >
          {block.items.map((item) => (
            <li key={item} className="pl-1.5">
              <Rich text={item} />
            </li>
          ))}
        </List>
      );
    }
    case "table":
      return <Table block={block} />;
    case "cta":
      return (
        <p
          className={cn(
            PROSE,
            BODY,
            "rounded-xl border border-prism-cyan-200/70 bg-gradient-to-br from-prism-cyan-50 via-prism-cyan-50/40 to-card px-5 py-4",
          )}
        >
          <Rich text={block.text} />
        </p>
      );
  }
}

function Section({ heading, children }: { heading: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-5">
      <Heading>{heading}</Heading>
      {children}
    </section>
  );
}

export function GuideArticle({ guide }: { guide: Guide }) {
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: guide.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: plainText(faq.answer) },
    })),
  };

  return (
    // Top padding clears the fixed header, as the other heroes do (pt-36).
    <article className="px-4 pb-24 pt-32 sm:px-6 sm:pt-40 lg:pb-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd).replace(/</g, "\\u003c") }}
      />

      <div className="mx-auto flex max-w-[72rem] flex-col gap-14">
        <header className={cn(PROSE, "flex flex-col gap-6 border-b border-black/[0.06] pb-10")}>
          <Link
            href={guide.back.href}
            className="inline-flex w-fit items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-3.5" aria-hidden />
            {guide.back.label}
          </Link>
          <RoleKicker color={guide.kicker.color}>{guide.kicker.label}</RoleKicker>
          <h1 className="text-balance text-[clamp(2.125rem,4vw,3.25rem)] leading-[1.06]">{guide.title}</h1>
          <p className="text-[1.125rem] leading-relaxed text-foreground/85">
            <Rich text={guide.answer} />
          </p>
          <p className="text-[0.9375rem] leading-7 text-muted-foreground">
            <Rich text={guide.disclosure} />
          </p>
        </header>

        {guide.sections.map((section) => (
          <Section key={section.heading} heading={section.heading}>
            {section.blocks.map((block, i) => (
              <Block key={i} block={block} />
            ))}
          </Section>
        ))}

        <Section heading="Frequently asked questions">
          <div className={cn(PROSE, "flex flex-col divide-y divide-black/[0.06] border-y border-black/[0.06]")}>
            {guide.faqs.map((faq) => (
              <div key={faq.question} className="flex flex-col gap-2 py-5">
                <h3 className="text-lg leading-snug">{faq.question}</h3>
                <p className={BODY}>
                  <Rich text={faq.answer} />
                </p>
              </div>
            ))}
          </div>
          {guide.closer && <Block block={{ type: "cta", text: guide.closer }} />}
        </Section>

        <Section heading="Sources">
          <ul className={cn(PROSE, "flex flex-col gap-2 text-sm leading-6 text-muted-foreground")}>
            {guide.sources.map((source) => (
              <li key={source}>
                <Rich text={source} />
              </li>
            ))}
          </ul>
        </Section>

        <Section heading="Update history">
          <ul className={cn(PROSE, "flex flex-col gap-2 text-sm leading-6 text-muted-foreground")}>
            {guide.updates.map((update) => (
              <li key={update}>
                <Rich text={update} />
              </li>
            ))}
          </ul>
        </Section>
      </div>
    </article>
  );
}
