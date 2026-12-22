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
      { text: "API", link: "/api/core-api" },
      { text: "Examples", link: "/examples/overview" },
    ],
    sidebar: {
      "/guide/": [
        {
          text: "Getting Started",
          items: [
            { text: "Introduction", link: "/guide/introduction" },
            { text: "Installation", link: "/guide/installation" },
            { text: "Quick Start", link: "/guide/quick-start" },
          ],
        },
        {
          text: "Core Concepts",
          items: [
            { text: "How It Works", link: "/guide/how-it-works" },
            { text: "Configuration", link: "/guide/configuration" },
            { text: "Deadlines", link: "/guide/deadlines" },
          ],
        },
      ],
      "/api/": [
        {
          text: "API Reference",
          items: [
            { text: "Core API", link: "/api/core-api" },
            { text: "React Components", link: "/api/react" },
            { text: "Next.js Components", link: "/api/next" },
            { text: "Types", link: "/api/types" },
          ],
        },
      ],
      "/examples/": [
        {
          text: "Examples",
          items: [
            { text: "Overview", link: "/examples/overview" },
            { text: "Basic Usage", link: "/examples/basic-usage" },
            { text: "Script Tag Demo", link: "/examples/script-tag-demo" },
            { text: "React Integration", link: "/examples/react" },
            { text: "Next.js Integration", link: "/examples/next" },
            { text: "Advanced Scenarios", link: "/examples/advanced" },
            {
              text: "React Warning Test",
              link: "/examples/react-warning-test",
            },
            {
              text: "Next.js Warning Test",
              link: "/examples/nextjs-warning-test",
            },
          ],
        },
      ],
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
