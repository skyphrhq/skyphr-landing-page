import JsonLd from "@/app/components/JsonLd";
import { GET_BLOG_SLUGS, getBlogPageData } from "@/app/content/pageContent/pageData/blog";
import { COMMON_CONTACT_US_SECTION_DATA, HOME_PAGE_DATA } from "@/app/content/pageContent/pageData/home.data";
import BlogArticleScreen from "@/app/screens/blogs/blogArticleScreen";
import ContactUsSection from "@/app/screens/contactUsSection";
import ReadyToScaleSection from "@/app/screens/readyToScaleSection";
import { createBlogPostMetadata } from "@/app/utils/seo/metadata";
import { generateBlogPostSchemas } from "@/app/utils/seo/schema";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type BlogDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

// Only posts saved by the CMS in data/blogs/ exist; anything else is a 404
export const dynamicParams = false;

export function generateStaticParams() {
  return GET_BLOG_SLUGS().map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({ params }: BlogDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const blogPageData = getBlogPageData(slug);

  if (!blogPageData) {
    notFound();
  }

  return createBlogPostMetadata(blogPageData);
}

async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const { slug } = await params;
  const blogPageData = getBlogPageData(slug);

  if (!blogPageData) {
    notFound();
  }

  return (
    <>
      <JsonLd data={generateBlogPostSchemas(blogPageData)} />
      <BlogArticleScreen data={blogPageData} />
      {HOME_PAGE_DATA?.readyToScale && (
        <section className="w-full h-auto overflow-hidden">
          {/* Compact headings: the post's <h1> stays the largest heading on the page */}
          <ReadyToScaleSection data={HOME_PAGE_DATA.readyToScale} headingSize="COMPACT" />
        </section>
      )}
      <section className="w-full h-auto overflow-hidden">
        <ContactUsSection data={COMMON_CONTACT_US_SECTION_DATA} headingSize="COMPACT" />
      </section>
    </>
  );
}

export default BlogDetailPage;
