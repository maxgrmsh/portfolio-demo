import { cookies, draftMode } from "next/headers";
import { redirect } from "next/navigation";
import config, { slugPattern } from "../../../../../keystatic.config";
import { hasWriteAccess, tokenCookie } from "@/lib/preview";

/**
 * Entry to preview: the admin's "Preview" button opens /api/preview/start?slug=<slug>.
 * Turns on Next.js Draft Mode only for someone signed in to the admin with write access to the repository,
 * then opens the case page.
 */
export async function GET(request: Request) {
  const slug = new URL(request.url).searchParams.get("slug");
  if (!slug || !slugPattern.test(slug)) {
    return new Response("Невідомий кейс.", { status: 400 });
  }

  // On the live site: only the site's editor. Locally (local mode) there is no GitHub sign-in.
  if (config.storage.kind === "github") {
    const token = (await cookies()).get(tokenCookie)?.value;
    if (!token || !(await hasWriteAccess(token))) {
      return new Response("Превʼю доступне лише після входу в адмінку /keystatic.", { status: 401 });
    }
  }

  (await draftMode()).enable();
  // Built from the checked slug, not from the raw address, so the link cannot send you elsewhere.
  redirect(`/work/${slug}`);
}
