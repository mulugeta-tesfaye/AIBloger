
'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';
import { generateBlogContent } from '@/ai/flows/generate-blog-content';
import { posts } from './data';
import { Post } from './definitions';
import { summarizeBlogPost } from '@/ai/flows/summarize-blog-post';
import { PlaceHolderImages } from './placeholder-images';


export async function handleGenerateContent(prompt: string) {
  if (!prompt) {
    return { error: 'Prompt cannot be empty.' };
  }
  try {
    const result = await generateBlogContent({ prompt });
    return { data: result };
  } catch (error) {
    console.error(error);
    return { error: 'Failed to generate content. Please try again.' };
  }
}

const PostSchema = z.object({
    id: z.string().optional(),
    title: z.string().min(1, 'Title is required'),
    content: z.string().min(1, 'Content is required'),
});

export async function createOrUpdatePost(formData: FormData) {
    const validatedFields = PostSchema.safeParse({
        id: formData.get('id') as string,
        title: formData.get('title'),
        content: formData.get('content'),
    });

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors,
            message: 'Missing Fields. Failed to process post.',
        };
    }

    const { id, title, content } = validatedFields.data;
    
    const summaryResult = await summarizeBlogPost({ blogPostContent: content });
    const summary = summaryResult.summary;

    if (id) {
        // Update existing post
        const postIndex = posts.findIndex(p => p.id === id);
        if (postIndex > -1) {
            posts[postIndex] = {
                ...posts[postIndex],
                title,
                content,
                summary,
                slug: title.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, ''),
            };
            console.log('Post Updated:', posts[postIndex]);
        } else {
            // This should not happen if we're coming from a valid edit page
             return {
                message: 'Post not found.',
            };
        }
    } else {
        // Create new post
        const newPost: Post = {
            id: (posts.length + 1).toString(),
            title,
            content,
            summary,
            slug: title.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, ''),
            author: 'Admin',
            createdAt: new Date().toISOString(),
            coverImage: PlaceHolderImages[posts.length % PlaceHolderImages.length].imageUrl,
        };
        posts.unshift(newPost);
        console.log('New Post Created:', newPost);
    }
    
    revalidatePath('/admin0985/posts');
    revalidatePath('/blog');
    redirect('/admin0985/posts');
}


export async function deletePost(id: string) {
    const postIndex = posts.findIndex(p => p.id === id);
    if (postIndex > -1) {
        posts.splice(postIndex, 1);
        console.log(`Deleting post with id: ${id}`);
        revalidatePath('/admin0985/posts');
        revalidatePath('/blog');
    }
}

export async function approveComment(id: string) {
    console.log(`Approving comment with id: ${id}`);
    revalidatePath('/admin0985/comments');
}

export async function deleteComment(id: string) {
    console.log(`Deleting comment with id: ${id}`);
    revalidatePath('/admin0985/comments');
}
