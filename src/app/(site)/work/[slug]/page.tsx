import Markdoc from "@markdoc/markdoc";
import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HeroReveal } from "@/components/HeroReveal/HeroReveal";
import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import { getPreview, type CaseReader } from "@/lib/preview";
import { getImageSize, getPublishedCases, isPreviewImage, previewImageSrc, reader } from "@/lib/work";
import { CaseContent, collectImageSources, mapImageSources } from "./CaseContent";

/** Stand-in slug when there are no published cases: Cache Components need at least one param. It shows 404. */
const NO_CASES = "__no-cases__";

/** One page per published case. Drafts get no page; in preview they are rendered on request. */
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
  const preview = await getPreview();
  if (preview.status === "on") {
    const entry = await preview.reader.collections.work.read(slug).catch(() => null);
    return entry ? { title: `Превʼю: ${entry.title} — maxharmash`, robots: { index: false } } : {};
  }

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

/** Where the case is read from: deployed files (`off`), files on disk with drafts (`local`), GitHub main (`remote`). */
type Source = "off" | "local" | "remote";

/** Everything the case page shows, or null for a missing case (and for a draft outside preview). */
async function loadCase(source: CaseReader, slug: string, mode: Source) {
  const entry = await source.collections.work.read(slug);
  if (!entry || (entry.draft && mode === "off")) return null;

  const tree = Markdoc.transform((await entry.content()).node);
  // In remote preview, pictures that are only in GitHub so far go through /api/preview/image.
  if (mode === "remote") await mapImageSources(tree, previewImageSrc);
  const cover = entry.cover && mode === "remote" ? await previewImageSrc(entry.cover) : entry.cover;

  const sources = cover ? [cover, ...collectImageSources(tree)] : collectImageSources(tree);
  const sizes = new Map(await Promise.all(sources.map(async (src) => [src, await getImageSize(src)] as const)));

  // The next case in the Order list; after the last one comes the first.
  const cases = await getPublishedCases();
  const index = cases.findIndex((item) => item.slug === slug);
  const next = cases.length > 1 ? cases[(index + 1) % cases.length] : undefined;

  return { entry, cover, tree, sizes, next };
}

const labelClass = "flex items-center gap-3 font-mono text-caption uppercase text-accent-ink";
const termClass = "font-mono text-caption uppercase text-ink-muted";

/** The case page itself. */
function CaseView({ data }: { data: NonNullable<Awaited<ReturnType<typeof loadCase>>> }) {
  const { entry, cover, tree, sizes, next } = data;
  const coverSize = cover ? sizes.get(cover) : undefined;

  return (
    <article aria-labelledby="case-title" className="mt-8 flex flex-col gap-8 md:mt-section">
      <HeroReveal>
        <header className="flex flex-col items-start gap-6">
          <p data-reveal="label" className={labelClass}>
            <span className="border border-accent-ink px-2">{String(entry.order).padStart(2, "0")}</span>
            Кейс
            {/* Seen only in preview: outside it drafts have no page. */}
            {entry.draft && <span className="bg-accent px-2 text-ink">Чернетка</span>}
          </p>
          <h1 id="case-title" data-reveal="title" className="font-mono text-heading md:text-display">
            {entry.title}
          </h1>
          {entry.summary && <p data-reveal="text" className="font-sans text-lead text-ink-muted">{entry.summary}</p>}
        </header>

        {cover && coverSize && (
          <Image
            data-reveal="media"
            src={cover}
            alt={entry.coverAlt}
            width={coverSize.width}
            height={coverSize.height}
            preload
            unoptimized={isPreviewImage(cover)}
            sizes="(min-width: 1224px) 1192px, 100vw"
            className="aspect-cover w-full rounded-card border border-line object-cover"
          />
        )}
      </HeroReveal>

      <ScrollReveal>
        <div className="grid gap-8 md:grid-cols-12 md:gap-6">
          <dl data-scroll="items" className="flex flex-col gap-6 self-start md:col-span-4">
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

          <div data-scroll="flow" className="flex flex-col gap-6 md:col-span-8">
            <CaseContent tree={tree} sizes={sizes} />
          </div>
        </div>

        {next && (
          <nav aria-label="Наступний кейс" className="mt-section flex flex-col gap-4">
            {/* The rule above the link, drawn on scroll. */}
            <span aria-hidden="true" data-scroll="line" className="mb-4 h-px bg-line" />
            <p className={labelClass}>
              <span data-scroll="title">Наступний кейс</span>
            </p>
            <Link
              data-scroll="text"
              href={`/work/${next.slug}`}
              className="self-start font-mono text-heading outline-ink transition-colors hover:text-accent-ink focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              {next.title} →
            </Link>
          </nav>
        )}
      </ScrollReveal>
    </article>
  );
}

/** Published case from the deployed files, cached until the next deploy. Null shows 404. */
async function renderCase(slug: string) {
  "use cache";
  cacheLife("max");
  const data = await loadCase(reader, slug, "off");
  return data ? <CaseView data={data} /> : null;
}

/**
 * Case page: content from Keystatic (src/content/work/<slug>.mdoc). Header and footer come from the layout.
 * In preview (with the admin sign-in) drafts are shown too, read fresh on every request, not from the cache.
 */
export default async function WorkCasePage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const preview = await getPreview();

  let page;
  if (preview.status === "on") {
    try {
      const data = await loadCase(preview.reader, slug, preview.remote ? "remote" : "local");
      page = data ? <CaseView data={data} /> : null;
    } catch (error) {
      // GitHub did not answer (or the sign-in expired mid-way): show the published version instead.
      console.error("Case preview failed, showing the published version:", error);
      page = await renderCase(slug);
    }
  } else {
    page = await renderCase(slug);
  }

  if (!page) notFound();
  return page;
}
