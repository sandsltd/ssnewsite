export const CONFIG = {
  // Google Search Console
  gscSiteUrl: "sc-domain:saunders-simmons.co.uk",

  // File paths
  strategyDocPath: "docs/seo-strategy.md",
  blogContentDir: "content/blog",

  // Content generation
  contentModel: "claude-sonnet-5-5" as const,
  // Sonnet 5.5 thinks by default; between_tools keeps the old no-thinking, text-only responses.
  // Cast because SDK 0.74 types predate between_tools.
  contentThinking: { type: "between_tools" } as unknown as { type: "disabled" },
  maxBlogWordCount: 1500,
  minBlogWordCount: 1000,

  // Email
  emailFrom: "Paige SEO <hello@saunders-simmons.co.uk>",
  emailSubjectPrefix: "Saunders Simmons SEO Report",

  // Site
  siteUrl: "https://www.saunders-simmons.co.uk",
  siteName: "Saunders Simmons",
};
