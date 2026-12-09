import { collection, config, fields } from "@keystatic/core";

/** Case images are saved here; Keystatic adds a folder named after the case's slug by itself. */
const workImages = {
  directory: "public/images/work",
  publicPath: "/images/work/",
};

/** The site's GitHub repository: the admin saves here, and draft previews read from its main branch. */
export const githubRepo = "maxgrmsh/portfolio-demo";

/** Allowed case slugs: lowercase English letters, numbers and single hyphens between words. */
export const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/**
 * Where the admin saves edits.
 * - Live site (production build): GitHub mode, every save is a commit straight to main, which Vercel deploys.
 * - Local `npm run dev`: local mode, edits go to the files of this project.
 * - Local dev with NEXT_PUBLIC_KEYSTATIC_GITHUB=1: GitHub mode, used once to create the GitHub App from the admin.
 */
const useGitHub =
  process.env.NODE_ENV === "production" || process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB === "1";

export default config({
  storage: useGitHub
    ? { kind: "github", repo: githubRepo }
    : { kind: "local" },
  ui: {
    brand: { name: "Portfolio admin" },
  },
  collections: {
    work: collection({
      label: "Work",
      // One file per case: src/content/work/<slug>.mdoc (fields on top, case text below).
      path: "src/content/work/*",
      slugField: "slug",
      // "Preview" button in the admin: opens the case on the site in preview mode, drafts included.
      previewUrl: "/api/preview/start?slug={slug}",
      // Document in the centre, the other fields in the sidebar.
      entryLayout: "content",
      format: { contentField: "content" },
      columns: ["order", "draft"],
      schema: {
        title: fields.text({
          label: "Title",
          description: "The name of the case. Shown on the card and as the heading of the case page.",
          validation: { isRequired: true },
        }),
        slug: fields.text({
          label: "Page address (slug)",
          description:
            "The last part of the page link, for example food-delivery-redesign gives /work/food-delivery-redesign. Use only lowercase English letters, numbers and hyphens, with no spaces.",
          validation: {
            isRequired: true,
            pattern: {
              regex: slugPattern,
              message:
                "Use only lowercase English letters, numbers and hyphens between words, for example food-delivery-redesign.",
            },
          },
        }),
        role: fields.text({
          label: "Role",
          description: "What you did in the project, for example Product designer.",
        }),
        year: fields.integer({
          label: "Year",
          description: "The year the project was finished, for example 2026.",
        }),
        order: fields.integer({
          label: "Order",
          description:
            "The place of the case in the list of works: 1 goes first, 2 second, and so on. Give every case its own number; the admin does not check for repeats.",
          validation: { isRequired: true, min: 1 },
        }),
        tags: fields.array(
          fields.text({ label: "Tag", validation: { isRequired: true } }),
          {
            label: "Tags",
            description:
              "Platform and industry, shown as labels on the card. Add each tag separately, for example Mobile, then E-commerce.",
            itemLabel: (props) => props.value,
          },
        ),
        summary: fields.text({
          label: "Short description",
          description:
            "One sentence about the result. Shown on the card and in search engine results.",
        }),
        cover: fields.image({
          label: "Cover",
          description: "The picture on the case card.",
          ...workImages,
        }),
        coverAlt: fields.text({
          label: "Cover description (alt)",
          description:
            "Describe what is in the cover picture. Screen readers read it aloud, and it is shown if the picture fails to load.",
        }),
        content: fields.markdoc({
          label: "Case text",
          description: "The main content of the case page: task, process, solution, result. Mix text and pictures freely.",
          options: { image: workImages },
        }),
        draft: fields.checkbox({
          label: "Draft",
          description: "Turn on to hide the case from the site. Turn off when it is ready to be shown.",
          defaultValue: false,
        }),
        ogImage: fields.image({
          label: "Sharing image (OG)",
          description: "The picture people see in messengers and social networks when you share the link.",
          ...workImages,
        }),
      },
    }),
  },
});
