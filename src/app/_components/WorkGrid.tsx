import { cacheLife } from "next/cache";
import { WorkCard } from "@/components/WorkCard/WorkCard";
import { getWorkCards } from "@/lib/work";

/**
 * Grid of case cards from Keystatic: one column below md, three from md.
 * `limit` shows only the first cases by Order (home page). Renders nothing when there are no cases.
 */
export async function WorkGrid({ limit }: { limit?: number }) {
  "use cache";
  // Cases change only with a commit, and every commit rebuilds the site.
  cacheLife("max");

  const cards = await getWorkCards(limit);
  if (!cards.length) return null;

  return (
    <ul data-scroll="sequence" className="grid gap-8 md:grid-cols-3 md:gap-6">
      {cards.map((card) => (
        <li key={card.slug}>
          <WorkCard
            href={`/work/${card.slug}`}
            title={card.title}
            description={card.summary}
            cover={card.cover}
            coverAlt={card.coverAlt}
          />
        </li>
      ))}
    </ul>
  );
}
