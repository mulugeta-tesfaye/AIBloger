import { config } from 'dotenv';
config();

import '@/ai/flows/generate-blog-content.ts';
import '@/ai/flows/summarize-blog-post.ts';
import '@/ai/flows/suggest-blog-titles.ts';