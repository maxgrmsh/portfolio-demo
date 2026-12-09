import { createGitHubReader } from "@keystatic/core/reader/github";
import { cookies, draftMode } from "next/headers";
import { cache } from "react";
import config, { githubRepo } from "../../keystatic.config";
import { reader } from "./work";

/** Cookie Keystatic sets after you sign in to the admin with GitHub. */
export const tokenCookie = "keystatic-gh-access-token";

/**
 * Whether the token may write to the site's repository.
 * The repository is public, so any GitHub token can read it: only write access means "this is the site's editor".
 */
export async function hasWriteAccess(token: string): Promise<boolean> {
  try {
    const res = await fetch(`https://api.github.com/repos/${githubRepo}`, {
      headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json" },
      cache: "no-store",
    });
    if (!res.ok) return false;
    const repo = (await res.json()) as { permissions?: { push?: boolean } };
    return repo.permissions?.push === true;
  } catch {
    return false;
  }
}

/** What both readers share: the local one (files on disk) and the GitHub one. */
export type CaseReader = Pick<typeof reader, "collections">;

export type Preview =
  /** Normal visit: only published cases from the deployed files. */
  | { status: "off" }
  /** Preview is on, but the admin sign-in is missing or expired: still only published cases. */
  | { status: "no-access" }
  /** Preview with drafts. `remote`: read from GitHub main, so changes show before the next deploy. */
  | { status: "on"; reader: CaseReader; remote: boolean };

/**
 * Preview state for the current request. Cookies are read only when preview (Next.js Draft Mode) is on,
 * so normal pages stay static. Runs once per request (React `cache`).
 */
export const getPreview = cache(async (): Promise<Preview> => {
  const { isEnabled } = await draftMode();
  if (!isEnabled) return { status: "off" };

  // Local admin (npm run dev): the files on disk are the latest version.
  if (config.storage.kind === "local") {
    return { status: "on", reader, remote: false };
  }

  const token = (await cookies()).get(tokenCookie)?.value;
  if (!token || !(await hasWriteAccess(token))) return { status: "no-access" };
  return {
    status: "on",
    reader: createGitHubReader(config, { repo: githubRepo, ref: "main", token }),
    remote: true,
  };
});
