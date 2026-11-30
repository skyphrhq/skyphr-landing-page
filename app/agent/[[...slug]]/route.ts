import { absoluteUrl } from "@/app/utils/seo/metadata";
import { readFile } from "fs/promises";
import { notFound } from "next/navigation";
import path from "path";

export const runtime = "nodejs";

type RouteContext = {
  params: Promise<{
    slug?: string[];
  }>;
};

export async function getMarkDownFilePath(slug?: string[]) {
  const safeSlug = slug?.length ? slug.join("/") : "home";

  if (safeSlug.includes("..")) {
    return null;
  }
  return path.join(process.cwd(), "app", "content", "markdown", `${safeSlug}.md`);
}

export async function GET(_request: Request, context: RouteContext) {
  const { slug } = await context.params;

  const markdownPath = await getMarkDownFilePath(slug);

  if (!markdownPath) {
    notFound();
  }

  try {
    const markdown = await readFile(markdownPath, "utf-8");
    // /agent/<path> mirrors the HTML page at /<path>; point search engines at that page so the markdown copy is
    // never picked as a duplicate canonical
    const canonicalUrl = absoluteUrl(slug?.length ? `/${slug.join("/")}` : "/");

    return new Response(markdown, {
      status: 200,
      headers: {
        Link: `<${canonicalUrl}>; rel="canonical"`,
        "Content-Type": "text/markdown; charset=utf-8",
        "Cache-Control": "public, max-age=3600, s-maxage=86400",
        Vary: "Accept",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    notFound();
  }
}
