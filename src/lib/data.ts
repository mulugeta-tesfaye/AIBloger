import type { Post, Comment } from './definitions';

export const posts: Post[] = [
  {
    id: '1',
    slug: 'getting-started-with-ai-blogging',
    title: 'Getting Started with AI Blogging',
    summary: 'Learn how to leverage artificial intelligence to supercharge your content creation process and build a successful blog.',
    content: `
# Getting Started with AI Blogging

In the age of information, content is king. But creating high-quality, engaging content consistently can be a daunting task. This is where Artificial Intelligence (AI) comes in. AI-powered tools can help you brainstorm ideas, generate drafts, optimize for SEO, and even create entire articles.

## Why Use AI for Blogging?

1.  **Increased Efficiency**: AI can generate content much faster than a human can. This frees up your time to focus on other aspects of your blog, such as promotion and community engagement.
2.  **Overcome Writer's Block**: Staring at a blank page? AI can provide you with a starting point or a fresh perspective to get your creative juices flowing.
3.  **Improved SEO**: Many AI tools are designed to create SEO-friendly content, helping your blog rank higher in search engine results.
4.  **Consistency**: Maintain a regular posting schedule with ease, keeping your audience engaged and coming back for more.

## How to Get Started

Getting started is easier than you think. Our platform, AIBlogger, has built-in AI capabilities. In the admin dashboard, simply navigate to "New Post" and you'll find an option to generate content based on a prompt.

- **Provide a clear prompt**: The quality of the AI's output depends heavily on the quality of your input. Be specific about the topic, tone, and desired length.
- **Review and edit**: AI is a powerful assistant, not a replacement for a human writer. Always review the generated content, fact-check, and add your own unique voice and insights.
- **Experiment**: Don't be afraid to try different prompts and experiment with the AI's capabilities. You'll soon discover what works best for you and your audience.

Welcome to the future of blogging. Let's create something amazing together!
    `,
    author: 'Admin',
    createdAt: '2023-10-01T10:00:00Z',
    coverImage: 'https://picsum.photos/seed/1/1200/800',
  },
  {
    id: '2',
    slug: 'the-future-of-web-development',
    title: 'The Future of Web Development with AI',
    summary: 'Explore the exciting intersection of AI and web development, and what it means for developers and businesses.',
    content: `
# The Future of Web Development with AI

Web development is an ever-evolving field. From static HTML pages to dynamic, interactive web applications, the landscape is constantly changing. The next major shift is already underway, driven by Artificial Intelligence.

## AI-Powered Coding Assistants

Tools like GitHub Copilot are changing the way developers write code. These assistants can suggest lines of code, complete functions, and even write entire algorithms based on natural language descriptions. This can dramatically speed up development time and reduce the number of bugs.

## Automated Testing and Debugging

AI can analyze codebases to identify potential bugs and vulnerabilities before they make it to production. It can also generate test cases automatically, ensuring more robust and reliable applications.

## Personalized User Experiences

AI algorithms can analyze user behavior to provide personalized content, product recommendations, and UI adjustments in real-time. This leads to higher engagement and conversion rates. Imagine a website that adapts its layout and content to fit the individual preferences of each visitor.

## The Road Ahead

While AI presents enormous opportunities, it's not without its challenges. Developers will need to adapt and learn new skills. Ethical considerations around data privacy and algorithmic bias must be addressed.

However, one thing is certain: AI is not here to replace web developers. It's here to empower them, to handle the repetitive and tedious tasks, and to free them up to focus on what they do best: creative problem-solving and building beautiful, user-friendly experiences.
    `,
    author: 'Admin',
    createdAt: '2023-10-05T14:30:00Z',
    coverImage: 'https://picsum.photos/seed/5/1200/800',
  },
];

export const comments: Comment[] = [
  {
    id: '1',
    postId: '1',
    author: 'JaneDoe',
    content: 'This is a fantastic introduction to AI blogging. I\'m excited to try it out!',
    createdAt: '2023-10-01T12:00:00Z',
    isApproved: true,
  },
  {
    id: '2',
    postId: '1',
    author: 'JohnSmith',
    content: 'Great article! Can you recommend any specific AI tools for SEO optimization?',
    createdAt: '2023-10-02T09:15:00Z',
    isApproved: true,
  },
  {
    id: '3',
    postId: '1',
    author: 'SpamBot',
    content: 'Buy now cheap widgets!!!',
    createdAt: '2023-10-02T11:00:00Z',
    isApproved: false,
  },
  {
    id: '4',
    postId: '2',
    author: 'DevPro',
    content: 'Copilot has been a game-changer for my workflow. The future is exciting!',
    createdAt: '2023-10-06T10:00:00Z',
    isApproved: true,
  },
];
