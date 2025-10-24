import Image from "next/image";
import Link from "next/link";
import type { Post } from "@/lib/definitions";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Badge } from "./ui/badge";
import { format } from 'date-fns';

export default function BlogCard({ post }: { post: Post }) {
  return (
    <Card className="flex flex-col overflow-hidden transform hover:scale-105 transition-transform duration-300 ease-in-out">
      <CardHeader className="p-0">
        <Link href={`/blog/${post.slug}`} className="block">
          <Image
            src={post.coverImage}
            alt={post.title}
            width={600}
            height={400}
            className="w-full h-48 object-cover"
            data-ai-hint="blog image"
          />
        </Link>
      </CardHeader>
      <CardContent className="flex-grow p-6">
        <CardTitle className="font-headline text-xl mb-2 leading-snug">
          <Link href={`/blog/${post.slug}`} className="hover:text-primary transition-colors">
            {post.title}
          </Link>
        </CardTitle>
        <p className="text-muted-foreground line-clamp-3">{post.summary}</p>
      </CardContent>
      <CardFooter className="p-6 pt-0 flex justify-between items-center">
        <time className="text-sm text-muted-foreground" dateTime={post.createdAt}>
          {format(new Date(post.createdAt), 'MMMM d, yyyy')}
        </time>
        <Button asChild variant="ghost" size="sm">
          <Link href={`/blog/${post.slug}`}>
            Read More <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
