
'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';
import { generateBlogContent } from '@/ai/flows/generate-blog-content';
import { login as loginUser, logout as logoutUser } from '@/lib/auth';

const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export async function authenticate(prevState: string | undefined, formData: FormData) {
  try {
    const parsedData = LoginSchema.parse(Object.fromEntries(formData.entries()));
    const result = await loginUser(formData);

    if (!result.success) {
      return result.message;
    }
  } catch (error) {
    if (error instanceof z.ZodError) {
      return 'Invalid email or password format.';
    }
    return 'An unexpected error occurred.';
  }
  redirect('/admin0985/dashboard');
}

export async function logout() {
  await logoutUser();
  redirect('/login');
}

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
    title: z.string().min(1, 'Title is required'),
    content: z.string().min(1, 'Content is required'),
});

export async function createPost(formData: FormData) {
    const validatedFields = PostSchema.safeParse({
        title: formData.get('title'),
        content: formData.get('content'),
    });

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors,
            message: 'Missing Fields. Failed to Create Post.',
        };
    }
    
    // In a real app, you would save this to a database.
    console.log('New Post Created:', validatedFields.data);

    revalidatePath('/admin0985/posts');
    redirect('/admin0985/posts');
}


export async function deletePost(id: string) {
    // In a real app, you would delete this from a database.
    console.log(`Deleting post with id: ${id}`);
    revalidatePath('/admin0985/posts');
}

export async function approveComment(id: string) {
    console.log(`Approving comment with id: ${id}`);
    revalidatePath('/admin0985/comments');
}

export async function deleteComment(id: string) {
    console.log(`Deleting comment with id: ${id}`);
    revalidatePath('/admin0985/comments');
}
