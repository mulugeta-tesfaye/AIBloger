import { posts } from "@/lib/data";
import { notFound } from "next/navigation";
import Image from "next/image";
import { format } from "date-fns";
import CommentsSection from "@/components/comments-section";
import { Calendar, UserCircle } from "lucide-react";
import Markdown from "markdown-to-jsx";

export async function generateStaticParams() {
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = posts.find((p) => p.slug === params.slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 max-w-4xl">
      <header className="mb-8">
        <h1 className="font-headline text-3xl md:text-5xl font-bold mb-4 text-center leading-tight">
          {post.title}
        </h1>
        <div className="flex justify-center items-center space-x-4 text-muted-foreground text-sm">
          <div className="flex items-center space-x-2">
            <UserCircle className="h-4 w-4" />
            <span>{post.author}</span>
          </div>
          <span className="text-muted-foreground/50">|</span>
          <div className="flex items-center space-x-2">
            <Calendar className="h-4 w-4" />
            <time dateTime={post.createdAt}>
              {format(new Date(post.createdAt), "MMMM d, yyyy")}
            </time>
          </div>
        </div>
      </header>
      <div className="relative w-full h-64 md:h-96 rounded-lg overflow-hidden shadow-lg mb-8">
        <Image
          src={post.coverImage}
          alt={post.title}
          fill
          className="object-cover"
          data-ai-hint="blog post header"
          priority
        />
      </div>
      <div
        className="prose prose-lg dark:prose-invert max-w-none prose-headings:font-headline prose-a:text-primary hover:prose-a:text-primary/80 prose-strong:font-semibold"
      >
        <Markdown>{post.content}</Markdown>
      </div>

      <hr className="my-12" />

      <CommentsSection postId={post.id} />
    </article>
  );
}
