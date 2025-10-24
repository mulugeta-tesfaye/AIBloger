import { comments } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { format } from "date-fns";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";
import { Send } from "lucide-react";

export default function CommentsSection({ postId }: { postId: string }) {
  const postComments = comments.filter(
    (c) => c.postId === postId && c.isApproved
  );

  return (
    <section>
      <h2 className="font-headline text-2xl md:text-3xl font-bold mb-6">
        Comments ({postComments.length})
      </h2>
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="font-headline text-xl">Leave a Comment</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-4">
            <Textarea placeholder="Write your comment here..." />
            <Button disabled>
              <Send className="mr-2 h-4 w-4" />
              Submit Comment
            </Button>
            <p className="text-sm text-muted-foreground">
              (Comment submission is currently disabled for this demo)
            </p>
          </form>
        </CardContent>
      </Card>

      <div className="space-y-6">
        {postComments.length > 0 ? (
          postComments.map((comment) => (
            <div key={comment.id} className="flex space-x-4">
              <Avatar>
                <AvatarFallback>
                  {comment.author.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <p className="font-semibold">{comment.author}</p>
                  <time className="text-sm text-muted-foreground" dateTime={comment.createdAt}>
                    {format(new Date(comment.createdAt), "MMM d, yyyy")}
                  </time>
                </div>
                <p className="text-muted-foreground mt-1">{comment.content}</p>
              </div>
            </div>
          ))
        ) : (
          <p className="text-muted-foreground">Be the first to comment!</p>
        )}
      </div>
    </section>
  );
}
