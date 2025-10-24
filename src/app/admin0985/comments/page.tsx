import { comments } from "@/lib/data";
import { CommentsTable } from "@/components/admin/comments-table";

export default function AdminCommentsPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold font-headline">Manage Comments</h1>
      </div>
      <CommentsTable comments={comments} />
    </div>
  );
}
