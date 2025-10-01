import type { PostType } from "../modal/type";

export default function BlogItem({ post }: { post: PostType }) {
  return (
    <div className="p-4 border rounded-lg shadow-sm bg-white hover:shadow-md transition">
      <h2 className="text-xl font-semibold text-gray-800 mb-2">{post.title}</h2>
      <p className="text-gray-600">{post.body}</p>
    </div>
  );
}
