import { useState, useEffect } from "react";
import Link from "next/link";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    // check if cookie exists
    const hasToken = document.cookie.includes("token=valid-user");
    setIsLoggedIn(hasToken);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (username === "Sajjad" && password === "1234") {
      document.cookie = `token=valid-user; path=/;`;
      alert("✅ Login successful!");
      setIsLoggedIn(true);
      window.location.href = "/checkout";
    } else {
      alert("❌ Invalid username or password");
    }
  };

  const handleLogout = () => {
    // remove cookie
    document.cookie = "token=; Max-Age=0; path=/;";
    alert("🚪 Logged out!");
    setIsLoggedIn(false);
    window.location.href = "/login";
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-amber-100 px-4">
      <div className="w-full max-w-md bg-amber-50 rounded-2xl shadow-lg p-8">
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-black">EC Shop</h1>
          <p className="text-black">
            {isLoggedIn ? "You are logged in" : "Sign in with Username"}
          </p>
        </div>

        {!isLoggedIn ? (
          <form onSubmit={handleSubmit} className="space-y-6 flex flex-col gap-4">
            <div>
              <label htmlFor="username" className="block text-sm font-medium text-black">
                Username
              </label>
              <input
                type="text"
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="mt-1 block w-full rounded-lg border border-gray-600 bg-gray-700 text-black px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="Enter username"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-black">
                Password
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="mt-1 block w-full rounded-lg border border-gray-600 bg-gray-700 text-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 text-white font-medium py-2 rounded-lg hover:bg-indigo-700 transition"
            >
              Sign in
            </button>
          </form>
        ) : (
          <button
            onClick={handleLogout}
            className="w-full bg-red-600 text-white font-medium py-2 rounded-lg hover:bg-red-700 transition"
          >
            Logout
          </button>
        )}

        {!isLoggedIn && (
          <p className="mt-6 text-center text-sm text-gray-400">
            Don&apos;t have an account?{" "}
            <Link href="/register" className="text-indigo-400 hover:text-indigo-300">
              Sign up
            </Link>
          </p>
        )}
      </div>
    </div>
  );
}
