'use client';

import { useState } from 'react';
import { useFormStatus } from 'react-dom';
import { createOrUpdatePost, handleGenerateContent } from '@/lib/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Bot, Loader2, Save, Sparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import type { Post } from '@/lib/definitions';

export function PostForm({ post }: { post?: Post }) {
  const [prompt, setPrompt] = useState('');
  const [title, setTitle] = useState(post?.title || '');
  const [content, setContent] = useState(post?.content || '');
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();

  const handleGenerate = async () => {
    setIsGenerating(true);
    const result = await handleGenerateContent(prompt);
    setIsGenerating(false);

    if (result.error) {
      toast({
        variant: 'destructive',
        title: 'Generation Failed',
        description: result.error,
      });
    } else if (result.data) {
      setTitle(result.data.title);
      setContent(result.data.content);
      toast({
        title: 'Content Generated!',
        description: 'The AI has generated a title and content for your post.',
      });
    }
  };

  const formAction = createOrUpdatePost;

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <div className="lg:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-headline">
              <Bot /> AI Content Generator
            </CardTitle>
            <CardDescription>
              Enter a topic or a few keywords, and let our AI create a draft for you.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <Label htmlFor="ai-prompt">Prompt</Label>
              <Textarea
                id="ai-prompt"
                placeholder="e.g., 'The impact of quantum computing on modern cryptography'"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                disabled={isGenerating}
              />
            </div>
          </CardContent>
          <CardFooter>
            <Button onClick={handleGenerate} disabled={isGenerating || !prompt} className="w-full">
              {isGenerating ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Sparkles className="mr-2 h-4 w-4" />
              )}
              {isGenerating ? 'Generating...' : 'Generate Content'}
            </Button>
          </CardFooter>
        </Card>
      </div>

      <div className="lg:col-span-2">
        <form action={formAction}>
          {post && <input type="hidden" name="id" value={post.id} />}
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">{post ? 'Edit Post' : 'New Post'}</CardTitle>
              <CardDescription>
                Review and edit the content before publishing.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  name="title"
                  placeholder="Your blog post title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="content">Content</Label>
                <Textarea
                  id="content"
                  name="content"
                  placeholder="Write your blog post here. Supports Markdown."
                  className="min-h-[400px]"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  required
                />
              </div>
            </CardContent>
            <CardFooter>
              <SubmitButton isEditing={!!post} />
            </CardFooter>
          </Card>
        </form>
      </div>
    </div>
  );
}

function SubmitButton({ isEditing }: { isEditing: boolean }) {
    const { pending } = useFormStatus();

    return (
        <Button type="submit" disabled={pending}>
            {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
            {pending ? (isEditing ? 'Saving Changes...' : 'Publishing...') : (isEditing ? 'Save Changes' : 'Publish Post')}
        </Button>
    )
}
