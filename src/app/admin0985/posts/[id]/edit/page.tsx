import { PostForm } from "@/components/admin/post-form";
import { posts } from "@/lib/data";
import { notFound } from "next/navigation";

export default function EditPostPage({ params }: { params: { id: string } }) {
  const post = posts.find((p) => p.id === params.id);

  if (!post) {
    notFound();
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold font-headline">Edit Post</h1>
        <p className="text-muted-foreground">
          Make changes to your existing blog post.
        </p>
      </div>
      <PostForm post={post} />
    </div>
  );
}
