import { useEffect, useState } from "react";
import BlogList from "./components/BlogList";
import UserList from "./components/UserList";
import type { PostType, User } from "./modal/type";


export default function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [posts, setPosts] = useState<PostType[]>([]);
  const [selectedUser, setSelectedUser] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users");

        if (!res.ok) throw new Error("Không thể lấy danh sách user!");

        const data: User[] = await res.json();
        setUsers(data);
      } catch (error: unknown) {
        if (error instanceof Error) {
          setError(error.message);
        } else {
          setError("Có lỗi xảy ra");
        }
      }
    };
    fetchUsers();
  }, []);

  useEffect(() => {
    if (!selectedUser) return;
    const fetchPosts = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await fetch(
          `https://jsonplaceholder.typicode.com/posts?userId=${selectedUser}`
        );

        if (!res.ok) throw new Error("Không thể lấy bài viết!");
        
        const data: PostType[] = await res.json();
        setPosts(data);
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
  }, [selectedUser]);

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-center mb-6">📖 Blog Viewer</h1>

      <UserList users={users} onSelectUser={setSelectedUser} selectedUser={selectedUser} />

      {loading && <p className="text-blue-500 mt-4">Đang tải bài viết...</p>}
      {error && <p className="text-red-500 mt-4">{error}</p>}

      {!loading && !error && posts.length > 0 && <BlogList posts={posts} />}
    </div>
  );
}
