import type { User } from "../modal/type";

type UserListProps = {
  users: User[];
  onSelectUser: (id: number) => void;
  selectedUser: number | null;
};

export default function UserList({ users, onSelectUser, selectedUser }: UserListProps) {
  return (
    <div className="flex flex-wrap gap-2 mb-6 justify-center">
      {users.map((user) => (
        <button
          key={user.id}
          onClick={() => onSelectUser(user.id)}
          className={`px-4 py-2 rounded-lg border transition ${
            selectedUser === user.id
              ? "bg-blue-500 text-white"
              : "bg-white text-gray-700 hover:bg-blue-100"
          }`}
        >
          {user.name}
        </button>
      ))}
    </div>
  );
}
