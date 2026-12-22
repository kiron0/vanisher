import { defineConfig } from "vitepress";

export default defineConfig({
  title: "VanisherJS",
  description:
    "Fade a page or element out by a deadline. Works with JavaScript, React, Next.js, or a script tag.",

  base: "/",

  appearance: true,
  cleanUrls: true,
  metaChunk: true,

  head: [
    ["link", { rel: "icon", type: "image/svg+xml", href: "/logo.svg" }],
    [
      "link",
      { rel: "alternate icon", type: "image/png", href: "/favicon.png" },
    ],
    ["link", { rel: "apple-touch-icon", href: "/apple-touch-icon.png" }],
    ["meta", { property: "og:type", content: "website" }],
    [
      "meta",
      {
        property: "og:title",
        content: "VanisherJS - Fade any page out by its deadline",
      },
    ],
    [
      "meta",
      {
        property: "og:description",
        content:
          "Fade a page or element out by a deadline. Works with JavaScript, React, Next.js, or a script tag.",
      },
    ],
    [
      "meta",
      { property: "og:image", content: "https://vanisher.js.org/og-image.png" },
    ],
    ["meta", { property: "og:image:width", content: "1200" }],
    ["meta", { property: "og:image:height", content: "630" }],
    [
      "meta",
      {
        property: "og:image:alt",
        content:
          "The same invoice at 30, 15, and 3 days left, fading each time",
      },
    ],
    ["meta", { property: "og:url", content: "https://vanisher.js.org" }],
    // Twitter
    ["meta", { name: "twitter:card", content: "summary_large_image" }],
    [
      "meta",
      {
        name: "twitter:title",
        content: "VanisherJS - Fade any page out by its deadline",
      },
    ],
    [
      "meta",
      {
        name: "twitter:description",
        content:
          "Fade a page or element out by a deadline. Works with JavaScript, React, Next.js, or a script tag.",
      },
    ],
    [
      "meta",
      {
        name: "twitter:image",
        content: "https://vanisher.js.org/og-image.png",
      },
    ],
  ],

  themeConfig: {
    logo: {
      src: "/logo.svg",
      alt: "",
    },
    siteTitle: "VanisherJS",
    nav: [
      { text: "Guide", link: "/guide/introduction" },
      { text: "Examples", link: "/examples/overview" },
      { text: "Reference", link: "/api/core-api" },
    ],
    search: { provider: "local" },
    sidebar: [
      {
        text: "Get started",
        items: [
          { text: "Introduction", link: "/guide/introduction" },
          { text: "Installation", link: "/guide/installation" },
          { text: "Quick start", link: "/guide/quick-start" },
        ],
      },
      {
        text: "Guide",
        items: [
          { text: "Options", link: "/guide/configuration" },
          { text: "Dates and time zones", link: "/guide/deadlines" },
          { text: "Troubleshooting", link: "/guide/troubleshooting" },
          { text: "How it works", link: "/guide/how-it-works" },
        ],
      },
      {
        text: "Examples",
        items: [
          { text: "Overview", link: "/examples/overview" },
          { text: "Complete page", link: "/examples/basic-usage" },
          { text: "Script tag", link: "/examples/script-tag-demo" },
          { text: "React", link: "/examples/react" },
          { text: "Next.js", link: "/examples/next" },
          { text: "More examples", link: "/examples/advanced" },
        ],
      },
      {
        text: "Reference",
        items: [
          { text: "JavaScript API", link: "/api/core-api" },
          { text: "React component", link: "/api/react" },
          { text: "Next.js component", link: "/api/next" },
          { text: "TypeScript types", link: "/api/types" },
        ],
      },
    ],
    editLink: {
      pattern: "https://github.com/kiron0/vanisher/edit/main/apps/docs/:path",
      text: "Suggest a change to this page",
    },
    socialLinks: [
      {
        icon: "github",
        link: "https://github.com/kiron0/vanisher/tree/main/apps/package",
      },
    ],
    footer: {
      message: "Released under the MIT License.",
      copyright: `Copyright &copy; ${new Date().getFullYear()} Toufiq Hasan Kiron`,
    },
  },
  vite: {
    optimizeDeps: {
      include: ["vanisher"],
    },
  },
});
