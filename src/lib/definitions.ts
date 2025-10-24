
export interface Post {
  id: string;
  slug: string;
  title: string;
  content: string;
  summary: string;
  author: string;
  createdAt: string;
  coverImage: string;
}

export interface Comment {
  id: string;
  postId: string;
  author: string;
  content: string;
  createdAt: string;
  isApproved: boolean;
}

export interface User {
  id: string;
  email: string;
  name: string;
}
