'use client';

import type { Comment } from "@/lib/definitions";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Check, Trash2, X } from "lucide-react";
import { format } from "date-fns";
import { Badge } from "../ui/badge";
import { approveComment, deleteComment } from "@/lib/actions";
import { useToast } from "@/hooks/use-toast";

export function CommentsTable({ comments }: { comments: Comment[] }) {
    const { toast } = useToast();

    const handleApprove = async (id: string) => {
        await approveComment(id);
        toast({
          title: "Comment Approved",
          description: "The comment is now public. (This is a demo and data is not persisted).",
        });
    };

    const handleDelete = async (id: string) => {
        await deleteComment(id);
        toast({
          title: "Comment Deleted",
          description: "The comment has been removed. (This is a demo and data is not persisted).",
        });
    };

  return (
    <div className="rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Author</TableHead>
            <TableHead>Comment</TableHead>
            <TableHead className="hidden md:table-cell">Status</TableHead>
            <TableHead className="hidden lg:table-cell">Date</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {comments.map((comment) => (
            <TableRow key={comment.id}>
              <TableCell className="font-medium">{comment.author}</TableCell>
              <TableCell className="max-w-sm truncate">{comment.content}</TableCell>
              <TableCell className="hidden md:table-cell">
                <Badge variant={comment.isApproved ? "default" : "secondary"}>
                  {comment.isApproved ? "Approved" : "Pending"}
                </Badge>
              </TableCell>
              <TableCell className="hidden lg:table-cell">
                {format(new Date(comment.createdAt), "MM/dd/yyyy")}
              </TableCell>
              <TableCell className="text-right space-x-2">
                {!comment.isApproved && (
                    <form action={() => handleApprove(comment.id)} className="inline-block">
                        <Button variant="outline" size="icon" type="submit">
                            <Check className="h-4 w-4" />
                            <span className="sr-only">Approve</span>
                        </Button>
                    </form>
                )}
                <form action={() => handleDelete(comment.id)} className="inline-block">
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
