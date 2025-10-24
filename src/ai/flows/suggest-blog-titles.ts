'use server';

/**
 * @fileOverview A flow for suggesting blog titles based on the generated content.
 *
 * - suggestBlogTitles - A function that suggests blog titles.
 * - SuggestBlogTitlesInput - The input type for the suggestBlogTitles function.
 * - SuggestBlogTitlesOutput - The return type for the suggestBlogTitles function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestBlogTitlesInputSchema = z.object({
  content: z
    .string()
    .describe('The generated content of the blog post.'),
});
export type SuggestBlogTitlesInput = z.infer<typeof SuggestBlogTitlesInputSchema>;

const SuggestBlogTitlesOutputSchema = z.object({
  titles: z.array(z.string()).describe('An array of suggested blog titles.'),
});
export type SuggestBlogTitlesOutput = z.infer<typeof SuggestBlogTitlesOutputSchema>;

export async function suggestBlogTitles(input: SuggestBlogTitlesInput): Promise<SuggestBlogTitlesOutput> {
  return suggestBlogTitlesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestBlogTitlesPrompt',
  input: {schema: SuggestBlogTitlesInputSchema},
  output: {schema: SuggestBlogTitlesOutputSchema},
  prompt: `You are an expert blog title generator. Given the following blog content, suggest 5 appropriate blog titles.\n\nContent: {{{content}}}`,
});

const suggestBlogTitlesFlow = ai.defineFlow(
  {
    name: 'suggestBlogTitlesFlow',
    inputSchema: SuggestBlogTitlesInputSchema,
    outputSchema: SuggestBlogTitlesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
