import { useAuth } from "../auth/context/AuthContext";

export default function Dashboard() {
  const { user, logout } = useAuth();

  return (
    <div className="mx-auto flex min-h-screen max-w-2xl flex-col items-center justify-center gap-6 p-4">
      <h1 className="text-3xl font-bold">Dashboard</h1>
      {user && (
        <div className="text-center">
          <p className="text-lg">Welcome, {user.name}!</p>
          <p className="text-sm text-gray-500">{user.email}</p>
        </div>
      )}
      <button
        onClick={logout}
        className="rounded bg-red-600 px-4 py-2 text-white transition hover:bg-red-700"
      >
        Sign Out
      </button>
    </div>
  );
}
