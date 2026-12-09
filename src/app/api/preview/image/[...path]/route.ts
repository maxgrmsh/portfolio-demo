import { githubRepo } from "../../../../../../keystatic.config";
import { getPreview, tokenCookie } from "@/lib/preview";
import { cookies } from "next/headers";

const contentTypes: Record<string, string> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  avif: "image/avif",
  gif: "image/gif",
};

/**
 * Case pictures in preview that are already in GitHub main but not yet deployed:
 * /api/preview/image/images/work/<slug>/<file> serves public/images/work/<slug>/<file> from main.
 * Works only in preview with the admin sign-in.
 */
export async function GET(_request: Request, { params }: RouteContext<"/api/preview/image/[...path]">) {
  const { path } = await params;
  const file = path.join("/");
  const type = contentTypes[file.split(".").pop()?.toLowerCase() ?? ""];
  if (path[0] !== "images" || path[1] !== "work" || path.some((part) => part === ".." || part === "") || !type) {
    return new Response("Not found", { status: 404 });
  }

  const preview = await getPreview();
  const token = (await cookies()).get(tokenCookie)?.value;
  if (preview.status !== "on" || !preview.remote || !token) {
    return new Response("Not found", { status: 404 });
  }

  const res = await fetch(
    `https://api.github.com/repos/${githubRepo}/contents/public/${file}?ref=main`,
    {
      headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github.raw" },
      cache: "no-store",
    },
  );
  if (!res.ok) return new Response("Not found", { status: 404 });

  return new Response(res.body, {
    headers: { "Content-Type": type, "Cache-Control": "private, no-store" },
  });
}
