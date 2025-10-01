import type { PostType } from "../modal/type";
import BlogItem from "./BlogItem";

export default function BlogList({ posts }: { posts: PostType[] }) {
  return (
    <div className="space-y-4">
      {posts.map((post) => (
        <BlogItem key={post.id} post={post} />
      ))}
    </div>
  );
}
