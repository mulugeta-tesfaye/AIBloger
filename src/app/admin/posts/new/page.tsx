import { NewPostForm } from "@/components/admin/new-post-form";

export default function NewPostPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold font-headline">Create New Post</h1>
        <p className="text-muted-foreground">
          Use the power of AI to generate your blog content or write it from scratch.
        </p>
      </div>
      <NewPostForm />
    </div>
  );
}
