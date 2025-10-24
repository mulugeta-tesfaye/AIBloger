import { Button } from "@/components/ui/button";
import { posts } from "@/lib/data";
import { PlusCircle } from "lucide-react";
import Link from "next/link";
import { PostsTable } from "@/components/admin/posts-table";

export default function AdminPostsPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold font-headline">Manage Posts</h1>
        <Button asChild>
          <Link href="/admin0985/posts/new">
            <PlusCircle className="mr-2 h-4 w-4" />
            New Post
          </Link>
        </Button>
      </div>
      <PostsTable posts={posts} />
    </div>
  );
}
