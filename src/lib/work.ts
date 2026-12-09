import { access, readFile } from "node:fs/promises";
import path from "node:path";
import { createReader } from "@keystatic/core/reader";
import { imageSize } from "image-size";
import config from "../../keystatic.config";

/**
 * Reads the cases straight from the project files (src/content/work).
 * It works the same in every storage mode: on the live site each admin save is a commit,
 * Vercel rebuilds the site, and the files are on disk during the build.
 */
export const reader = createReader(process.cwd(), config);

export interface CaseLink {
  slug: string;
  title: string;
  order: number;
}

/** Published cases (without drafts), sorted by the Order field. */
export async function getPublishedCases(): Promise<CaseLink[]> {
  const entries = await reader.collections.work.all();
  return entries
    .filter(({ entry }) => !entry.draft)
    .map(({ slug, entry }) => ({ slug, title: entry.title, order: entry.order }))
    .sort((a, b) => a.order - b.order);
}

/** Fallback size when a picture cannot be read: keeps the layout instead of breaking the page. */
const fallbackSize = { width: 1600, height: 900 };

/** Size of a picture from `public` by its site path, e.g. /images/work/<slug>/cover.jpg. */
export async function getImageSize(src: string): Promise<{ width: number; height: number }> {
  if (!src.startsWith("/")) return fallbackSize;
  try {
    const file = await readFile(path.join(process.cwd(), "public", src));
    const { width, height } = imageSize(file);
    return width && height ? { width, height } : fallbackSize;
  } catch {
    return fallbackSize;
  }
}

/**
 * Picture address for the case page in preview: pictures already deployed are served as usual,
 * pictures that are only in GitHub main so far go through /api/preview/image.
 */
export async function previewImageSrc(src: string): Promise<string> {
  if (!src.startsWith("/images/work/")) return src;
  try {
    await access(path.join(process.cwd(), "public", src));
    return src;
  } catch {
    return `/api/preview/image${src}`;
  }
}

/** Pictures served by /api/preview/image skip the Next.js image optimizer: it cannot pass the sign-in cookie. */
export function isPreviewImage(src: string): boolean {
  return src.startsWith("/api/preview/image/");
}

export interface WorkCardData {
  slug: string;
  title: string;
  summary: string;
  cover?: { src: string; width: number; height: number };
  coverAlt: string;
}

/** Published cases for WorkCard grids, in Order. `limit` keeps only the first ones. */
export async function getWorkCards(limit?: number): Promise<WorkCardData[]> {
  const entries = await reader.collections.work.all();
  const published = entries
    .filter(({ entry }) => !entry.draft)
    .sort((a, b) => a.entry.order - b.entry.order)
    .slice(0, limit);
  return Promise.all(
    published.map(async ({ slug, entry }) => ({
      slug,
      title: entry.title,
      summary: entry.summary,
      cover: entry.cover ? { src: entry.cover, ...(await getImageSize(entry.cover)) } : undefined,
      coverAlt: entry.coverAlt,
    })),
  );
}
