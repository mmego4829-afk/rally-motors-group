import { notFound } from "next/navigation";
import { BLOG_POSTS } from "@/data/blog";
import BlogDetailClient from "@/components/BlogDetailClient";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();
  return <BlogDetailClient post={post} />;
}
