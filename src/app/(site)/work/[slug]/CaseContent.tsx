import Markdoc, { type RenderableTreeNode, type Tag } from "@markdoc/markdoc";
import Image from "next/image";
import Link from "next/link";
import { createElement, type ReactNode } from "react";
import { isPreviewImage } from "@/lib/work";

type Node = RenderableTreeNode | RenderableTreeNode[];
type ImageSizes = Map<string, { width: number; height: number }>;

const linkClass =
  "text-accent-ink underline underline-offset-2 outline-ink hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2";

/** Classes for the case text, by HTML tag. Tags not listed here are rendered as they are. */
const tagClasses: Record<string, string> = {
  h2: "mt-8 font-mono text-heading",
  h3: "mt-6 font-mono text-lead",
  h4: "font-mono text-body",
  p: "font-sans text-lead",
  ul: "flex list-disc flex-col gap-2 pl-6 font-sans text-lead marker:text-accent-ink",
  ol: "flex list-decimal flex-col gap-2 pl-6 font-sans text-lead marker:text-accent-ink",
  blockquote: "border-l-2 border-accent pl-4 font-sans text-lead text-ink-muted",
  hr: "border-line",
  code: "font-mono text-body",
};

/** Changes every picture src in the case text (preview: pictures not yet deployed). */
export async function mapImageSources(node: Node, map: (src: string) => Promise<string>): Promise<void> {
  if (Array.isArray(node)) {
    await Promise.all(node.map((child) => mapImageSources(child, map)));
    return;
  }
  if (!Markdoc.Tag.isTag(node)) return;
  if (node.name === "img" && typeof node.attributes.src === "string") {
    node.attributes.src = await map(node.attributes.src);
  }
  await mapImageSources(node.children, map);
}

/** Every src of the pictures in the case text, to read their sizes before rendering. */
export function collectImageSources(node: Node): string[] {
  if (Array.isArray(node)) return node.flatMap(collectImageSources);
  if (!Markdoc.Tag.isTag(node)) return [];
  const own = node.name === "img" && typeof node.attributes.src === "string" ? [node.attributes.src] : [];
  return [...own, ...node.children.flatMap(collectImageSources)];
}

function CaseImage({ tag, sizes }: { tag: Tag; sizes: ImageSizes }) {
  const src = String(tag.attributes.src);
  const size = sizes.get(src) ?? { width: 1600, height: 900 };
  return (
    <Image
      src={src}
      alt={typeof tag.attributes.alt === "string" ? tag.attributes.alt : ""}
      width={size.width}
      height={size.height}
      sizes="(min-width: 1224px) 790px, (min-width: 768px) 66vw, 100vw"
      unoptimized={isPreviewImage(src)}
      className="h-auto w-full rounded-card border border-line"
    />
  );
}

function renderNode(node: Node, sizes: ImageSizes, key?: number): ReactNode {
  if (Array.isArray(node)) return node.map((child, i) => renderNode(child, sizes, i));
  if (node === null || typeof node !== "object") return node;
  if (!Markdoc.Tag.isTag(node)) return null;

  const { name, attributes, children } = node;
  const renderChildren = () => children.map((child, i) => renderNode(child, sizes, i));

  if (name === "img") return <CaseImage key={key} tag={node} sizes={sizes} />;

  // A picture on its own line comes wrapped in a paragraph: show it without the <p>.
  if (name === "p" && children.length === 1 && Markdoc.Tag.isTag(children[0]) && children[0].name === "img") {
    return <CaseImage key={key} tag={children[0]} sizes={sizes} />;
  }

  if (name === "a") {
    const href = String(attributes.href ?? "");
    return href.startsWith("/") ? (
      <Link key={key} href={href} className={linkClass}>
        {renderChildren()}
      </Link>
    ) : (
      <a key={key} href={href} className={linkClass}>
        {renderChildren()}
      </a>
    );
  }

  // The page title is the only <h1>: a "#" heading in the case text becomes a section heading.
  const tagName = name === "h1" ? "h2" : name;
  return createElement(
    tagName,
    { key, className: tagClasses[tagName] },
    children.length ? renderChildren() : undefined,
  );
}

/** The case text from Keystatic (Markdoc), styled with the site's tokens. */
export function CaseContent({ tree, sizes }: { tree: RenderableTreeNode; sizes: ImageSizes }) {
  // Markdoc wraps the whole text in <article>; the page already has its own, so only the children go out.
  const root: Node = Markdoc.Tag.isTag(tree) && tree.name === "article" ? tree.children : tree;
  return <>{renderNode(root, sizes)}</>;
}
