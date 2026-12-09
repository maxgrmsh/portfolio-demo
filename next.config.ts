import type { NextConfig } from "next";

const caseFiles = ["./src/content/work/**/*", "./public/images/work/**/*"];

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Keystatic's GitHub sign-in sends you back to 127.0.0.1, so the dev server must accept that origin.
  allowedDevOrigins: ["127.0.0.1"],
  // Case pages and case grids (home, /work) read the .mdoc files and picture sizes from disk;
  // keep them next to the server code on Vercel.
  outputFileTracingIncludes: {
    "/": caseFiles,
    "/work": caseFiles,
    "/work/*": caseFiles,
  },
  // Storybook is built into public/storybook (npm run build) and opened at /storybook.
  async rewrites() {
    return [{ source: "/storybook", destination: "/storybook/index.html" }];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
