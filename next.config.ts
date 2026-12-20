import type { NextConfig } from "next";

const branch = process.env.VERCEL_GIT_COMMIT_REF;
// Vercel passes the git branch name as-is ("development"), so compare case-insensitively
const isDevelopmentBranch = branch?.toLowerCase() === "development";

console.log(
  "[next.config] branch:",
  branch,
  "| redirect:",
  isDevelopmentBranch ? "all paths -> skyphr.com" : "vercel.app host -> skyphr.com",
);

const nextConfig: NextConfig = {
  // The local blog CMS (blog-cms/) must never end up in the server bundle
  outputFileTracingExcludes: {
    "*": ["blog-cms/**"],
  },
  images: {
    // AVIF is ~30-50% smaller than WebP; browsers without AVIF support fall back to WebP
    formats: ["image/avif", "image/webp"],
  },
  experimental: {
    optimizePackageImports: ["react-icons", "gsap", "lenis"],
  },
  async redirects() {
    return [
      ...(!isDevelopmentBranch
        ? [
            {
              source: "/:path*",
              has: [{ type: "host" as const, value: "skyphr-landing-page.vercel.app" }],
              destination: "https://skyphr.com/:path*",
              permanent: true,
            },
          ]
        : []),
      // DEVELOPMENT build only: send every path to the live site
      ...(isDevelopmentBranch
        ? [
            {
              source: "/:path*",
              destination: "https://skyphr.com/:path*",
              permanent: true,
            },
          ]
        : []),
      {
        source: "/varun-patel",
        destination: "/about-us",
        permanent: true,
      },
      // The AI event photo matching case study was anonymised and moved off its old product-named slug
      {
        source: "/portfolio/glimps-ai-event-photo-delivery",
        destination: "/portfolio/ai-event-photo-matching-platform",
        permanent: true,
      },
      {
        source: "/agent/portfolio/glimps-ai-event-photo-delivery",
        destination: "/agent/portfolio/ai-event-photo-matching-platform",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      // The DEVELOPMENT build is the staging site on skyphr-landing-page.vercel.app (no redirect above). Keep it out of
      // search results, or Google indexes it as a duplicate of skyphr.com and can pick it as the canonical.
      ...(isDevelopmentBranch
        ? [
            {
              source: "/:path*",
              headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
            },
          ]
        : []),
      {
        source: "/",
        headers: [
          {
            key: "Link",
            value:
              '</.well-known/api-catalog>; rel="api-catalog"; type="application/linkset+json", </.well-known/ai-catalog.json>; rel="ai-catalog"; type="application/json", </.well-known/agents.json>; rel="service-doc"; type="application/json", </.well-known/dns-aid-records.txt>; rel="service-doc"; type="text/plain", </.well-known/http-message-signatures-directory>; rel="service-doc"; type="application/http-message-signatures-directory+json", </.well-known/mcp/server-card.json>; rel="service-doc"; type="application/json", </.well-known/agent-skills/index.json>; rel="service-doc"; type="application/json", </.well-known/agent-card.json>; rel="service-doc"; type="application/json", </llms.txt>; rel="service-doc"; type="text/plain", </sitemap.xml>; rel="service-doc"; type="application/xml", </robots.txt>; rel="service-doc"; type="text/plain"',
          },
        ],
      },
      {
        source: "/.well-known/api-catalog",
        headers: [
          {
            key: "Content-Type",
            value: "application/linkset+json; charset=utf-8",
          },
        ],
      },
      {
        source: "/.well-known/ai-catalog.json",
        headers: [
          {
            key: "Content-Type",
            value: "application/json; charset=utf-8",
          },
          {
            key: "Access-Control-Allow-Origin",
            value: "*",
          },
          {
            key: "Cache-Control",
            value: "public, max-age=86400",
          },
        ],
      },
      {
        source: "/.well-known/agents.json",
        headers: [
          {
            key: "Content-Type",
            value: "application/json; charset=utf-8",
          },
          {
            key: "Cache-Control",
            value: "public, max-age=86400",
          },
        ],
      },
      {
        source: "/.well-known/dns-aid-records.txt",
        headers: [
          {
            key: "Content-Type",
            value: "text/plain; charset=utf-8",
          },
          {
            key: "Cache-Control",
            value: "public, max-age=86400",
          },
        ],
      },
      {
        source: "/.well-known/http-message-signatures-directory",
        headers: [
          {
            key: "Content-Type",
            value: "application/http-message-signatures-directory+json; charset=utf-8",
          },
          {
            key: "Cache-Control",
            value: "public, max-age=86400",
          },
        ],
      },
      {
        source: "/.well-known/mcp/server-card.json",
        headers: [
          {
            key: "Content-Type",
            value: "application/json; charset=utf-8",
          },
          {
            key: "Cache-Control",
            value: "public, max-age=86400",
          },
        ],
      },
      {
        source: "/.well-known/agent-skills/index.json",
        headers: [
          {
            key: "Content-Type",
            value: "application/json; charset=utf-8",
          },
          {
            key: "Cache-Control",
            value: "public, max-age=86400",
          },
        ],
      },
      {
        source: "/.well-known/agent-card.json",
        headers: [
          {
            key: "Content-Type",
            value: "application/json; charset=utf-8",
          },
          {
            key: "Cache-Control",
            value: "public, max-age=86400",
          },
        ],
      },
      {
        source: "/robots.txt",
        headers: [
          {
            key: "Content-Type",
            value: "text/plain; charset=utf-8",
          },
        ],
      },
      {
        source: "/llms.txt",
        headers: [
          {
            key: "Content-Type",
            value: "text/plain; charset=utf-8",
          },
        ],
      },
      {
        source: "/auth.md",
        headers: [
          {
            key: "Content-Type",
            value: "text/markdown; charset=utf-8",
          },
          {
            key: "Cache-Control",
            value: "public, max-age=86400",
          },
        ],
      },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: "/",
          has: [
            {
              type: "header",
              key: "accept",
              value: "(.*)text/markdown(.*)",
            },
          ],
          destination: "/agent",
        },
        {
          source: "/about-us",
          has: [
            {
              type: "header",
              key: "accept",
              value: "(.*)text/markdown(.*)",
            },
          ],
          destination: "/agent/about-us",
        },
        {
          source: "/contact",
          has: [
            {
              type: "header",
              key: "accept",
              value: "(.*)text/markdown(.*)",
            },
          ],
          destination: "/agent/contact",
        },
        {
          source: "/services/:path*",
          has: [
            {
              type: "header",
              key: "accept",
              value: "(.*)text/markdown(.*)",
            },
          ],
          destination: "/agent/services/:path*",
        },
        {
          source: "/hire/:path*",
          has: [
            {
              type: "header",
              key: "accept",
              value: "(.*)text/markdown(.*)",
            },
          ],
          destination: "/agent/hire/:path*",
        },
        {
          source: "/blog/:path*",
          has: [
            {
              type: "header",
              key: "accept",
              value: "(.*)text/markdown(.*)",
            },
          ],
          destination: "/agent/blog/:path*",
        },
        {
          source: "/privacy-policy",
          has: [
            {
              type: "header",
              key: "accept",
              value: "(.*)text/markdown(.*)",
            },
          ],
          destination: "/agent/privacy-policy",
        },
      ],
    };
  },
};

export default nextConfig;
