import Markdoc from "@markdoc/markdoc";
import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getImageSize, getPublishedCases, reader } from "@/lib/work";
import { CaseContent, collectImageSources } from "./CaseContent";

/** Stand-in slug when there are no published cases: Cache Components need at least one param. It shows 404. */
const NO_CASES = "__no-cases__";

/** One page per published case. Drafts get no page. */
export async function generateStaticParams() {
  const cases = await getPublishedCases();
  return cases.length ? cases.map(({ slug }) => ({ slug })) : [{ slug: NO_CASES }];
}

/** The case's fields for <head>, or null for a draft or a missing case. */
async function getCaseMeta(slug: string) {
  "use cache";
  // Cases change only with a commit, and every commit rebuilds the site.
  cacheLife("max");
  const entry = await reader.collections.work.read(slug);
  if (!entry || entry.draft) return null;
  return { title: entry.title, summary: entry.summary, image: entry.ogImage ?? entry.cover };
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const meta = await getCaseMeta(slug);
  if (!meta) return {};
  return {
    title: `${meta.title} — maxharmash`,
    description: meta.summary || undefined,
    openGraph: {
      title: meta.title,
      description: meta.summary || undefined,
      images: meta.image ? [meta.image] : undefined,
    },
  };
}

const labelClass = "flex items-center gap-3 font-mono text-caption uppercase text-accent-ink";
const termClass = "font-mono text-caption uppercase text-ink-muted";

/** The whole case page, or null for a draft or a missing case (the page then shows 404). */
async function renderCase(slug: string) {
  "use cache";
  cacheLife("max");

  const entry = await reader.collections.work.read(slug);
  if (!entry || entry.draft) return null;

  const { node } = await entry.content();
  const tree = Markdoc.transform(node);
  const sources = entry.cover ? [entry.cover, ...collectImageSources(tree)] : collectImageSources(tree);
  const sizes = new Map(await Promise.all(sources.map(async (src) => [src, await getImageSize(src)] as const)));
  const coverSize = entry.cover ? sizes.get(entry.cover) : undefined;

  // The next case in the Order list; after the last one comes the first.
  const cases = await getPublishedCases();
  const index = cases.findIndex((item) => item.slug === slug);
  const next = cases.length > 1 ? cases[(index + 1) % cases.length] : undefined;

  return (
    <article aria-labelledby="case-title" className="mt-8 flex flex-col gap-8 md:mt-section">
      <header className="flex flex-col items-start gap-6">
        <p className={labelClass}>
          <span className="border border-accent-ink px-2">{String(entry.order).padStart(2, "0")}</span>
          Кейс
        </p>
        <h1 id="case-title" className="font-mono text-heading md:text-display">
          {entry.title}
        </h1>
        {entry.summary && <p className="font-sans text-lead text-ink-muted">{entry.summary}</p>}
      </header>

      {entry.cover && coverSize && (
        <Image
          src={entry.cover}
          alt={entry.coverAlt}
          width={coverSize.width}
          height={coverSize.height}
          preload
          sizes="(min-width: 1224px) 1192px, 100vw"
          className="aspect-cover w-full rounded-card border border-line object-cover"
        />
      )}

      <div className="grid gap-8 md:grid-cols-12 md:gap-6">
        <dl className="flex flex-col gap-6 self-start md:col-span-4">
          {entry.role && (
            <div className="flex flex-col gap-2">
              <dt className={termClass}>Роль</dt>
              <dd className="font-sans text-body">{entry.role}</dd>
            </div>
          )}
          {entry.year !== null && (
            <div className="flex flex-col gap-2">
              <dt className={termClass}>Рік</dt>
              <dd className="font-sans text-body">{entry.year}</dd>
            </div>
          )}
          {entry.tags.length > 0 && (
            <div className="flex flex-col gap-2">
              <dt className={termClass}>Теги</dt>
              <dd>
                <ul className="flex flex-wrap gap-2">
                  {entry.tags.map((tag) => (
                    <li key={tag} className="border border-line bg-surface px-2 font-mono text-caption">
                      {tag}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          )}
        </dl>

        <div className="flex flex-col gap-6 md:col-span-8">
          <CaseContent tree={tree} sizes={sizes} />
        </div>
      </div>

      {next && (
        <nav aria-label="Наступний кейс" className="mt-section flex flex-col gap-4 border-t border-line pt-8">
          <p className={labelClass}>Наступний кейс</p>
          <Link
            href={`/work/${next.slug}`}
            className="self-start font-mono text-heading outline-ink transition-colors hover:text-accent-ink focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            {next.title} →
          </Link>
        </nav>
      )}
    </article>
  );
}

/** Case page: content from Keystatic (src/content/work/<slug>.mdoc). Header and footer come from the layout. */
export default async function WorkCasePage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const page = await renderCase(slug);
  if (!page) notFound();
  return page;
}
