import { useEffect, useState } from "react";
import BlogList from "./components/BlogList";
import type { PostType } from "./modal/type";

export default function App() {
  const [posts, setPosts] = useState<PostType[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/posts");

        if (!res.ok) throw new Error("Lỗi khi fetch dữ liệu!");

        const data: PostType[] = await res.json();
        setPosts(data.slice(0, 10)); 
      } catch (error: unknown) {
        if (error instanceof Error) {
          setError(error.message);
        } else {
          setError("Có lỗi xảy ra");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  if (loading) return <p className="text-center text-blue-500 mt-10">Đang tải dữ liệu...</p>;
  if (error) return <p className="text-center text-red-500 mt-10">{error}</p>;

  return (
    <div className="max-w-3xl mx-auto p-4">
      <h1 className="text-3xl font-bold text-center mb-6">📖 Blog Viewer</h1>
      <BlogList posts={posts} />
    </div>
  );
}
