'use client';

import type { Post } from "@/lib/definitions";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2 } from "lucide-react";
import { format } from "date-fns";
import { deletePost } from "@/lib/actions";
import { useToast } from "@/hooks/use-toast";

export function PostsTable({ posts }: { posts: Post[] }) {
    const { toast } = useToast();

    const handleDelete = async (id: string) => {
        // This is for demonstration. In a real app, you'd want a confirmation dialog.
        await deletePost(id);
        toast({
          title: "Post Deleted",
          description: "The post has been deleted. (This is a demo and data is not persisted).",
        });
    };
  
  return (
    <div className="rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Title</TableHead>
            <TableHead className="hidden md:table-cell">Author</TableHead>
            <TableHead className="hidden lg:table-cell">Created At</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {posts.map((post) => (
            <TableRow key={post.id}>
              <TableCell className="font-medium">{post.title}</TableCell>
              <TableCell className="hidden md:table-cell">{post.author}</TableCell>
              <TableCell className="hidden lg:table-cell">
                {format(new Date(post.createdAt), "MMMM d, yyyy")}
              </TableCell>
              <TableCell className="text-right space-x-2">
                <Button variant="outline" size="icon" disabled>
                  <Pencil className="h-4 w-4" />
                   <span className="sr-only">Edit</span>
                </Button>
                <form action={() => handleDelete(post.id)} className="inline-block">
                    <Button variant="destructive" size="icon" type="submit">
                        <Trash2 className="h-4 w-4" />
                        <span className="sr-only">Delete</span>
                    </Button>
                </form>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
