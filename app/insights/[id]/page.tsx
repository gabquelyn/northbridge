import { notFound } from "next/navigation";
import Image from "next/image";
import type { Metadata } from "next";
import { get_blog, get_all_blogs } from "@/app/lib/blog";
import moment from "moment";

interface BlogPageProps {
  params: Promise<{
    id: string;
  }>;
}

// Allow ids that weren't generated at build time to be rendered on first request
export const dynamicParams = true;
// Re-generate cached pages at most once an hour (ISR). Adjust or remove as needed.
export const revalidate = 3600;

async function safeGetBlog(id: string): Promise<Blog | null> {
  try {
    const res = await get_blog(id);
    return res?.blog ?? null;
  } catch (err) {
    console.warn(`safeGetBlog: failed to fetch blog ${id}`, err);
    return null;
  }
}

export async function generateStaticParams() {
  try {
    const { blogs } = await get_all_blogs();
    return (blogs ?? []).map((blog: Blog) => ({ id: String(blog._id) }));
  } catch (err) {
    // API unreachable at build time (e.g. ECONNREFUSED) — skip prerendering,
    // pages will be rendered on demand instead of failing the build.
    console.warn("generateStaticParams: could not fetch blogs, skipping prerender", err);
    return [];
  }
}

export async function generateMetadata({
  params,
}: BlogPageProps): Promise<Metadata> {
  const { id } = await params;
  const blog = await safeGetBlog(id);
  if (!blog) return {};

  const ogImage = blog.images?.[0]?.url;

  return {
    title: blog.title,
    description: blog.description,
    openGraph: {
      title: blog.title,
      description: blog.description,
      type: "article",
      images: ogImage ? [{ url: ogImage }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: blog.title,
      description: blog.description,
      images: ogImage ? [ogImage] : undefined,
    },
  };
}

export default async function BlogPage({ params }: BlogPageProps) {
  const { id } = await params;
  const blog = await safeGetBlog(id);
  if (!blog) notFound();

  const heroImage = blog.images?.[0];

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-20">
      {heroImage && (
        <div className="relative w-full aspect-video rounded-2xl overflow-hidden border border-gray-100 mb-8 bg-gray-50">
          <Image
            src={heroImage.url}
            alt={blog.title}
            fill
            // priority
            sizes="(max-width: 768px) 100vw, 768px"
            className="object-cover"
          />
        </div>
      )}

      <header className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-darkBlue tracking-tight">
          {blog.title}
        </h1>
        <p className="mt-3 text-sm text-secondary">
          {moment(blog.createdAt).format("YYYY MMM D, h:mm A")}
        </p>
        <p className="mt-4 text-base text-secondary leading-relaxed">
          {blog.description}
        </p>
      </header>

      <div
        className={[
          "prose prose-neutral max-w-none",
          "prose-headings:text-darkBlue prose-headings:font-bold",
          "prose-strong:text-darkBlue",
          "prose-blockquote:border-l-primary prose-blockquote:text-secondary prose-blockquote:font-normal prose-blockquote:not-italic",
          "prose-a:text-primary prose-a:no-underline hover:prose-a:underline",
          "prose-img:rounded-xl prose-img:border prose-img:border-gray-100",
        ].join(" ")}
        dangerouslySetInnerHTML={{ __html: blog.content }}
      />
    </article>
  );
}