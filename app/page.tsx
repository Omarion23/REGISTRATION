"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function LandingPage() {
  const router = useRouter();
  type User = { email: string };
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600">
      <div className="bg-white p-10 rounded-2xl shadow-2xl w-full max-w-2xl text-center">
        <h1 className="text-4xl font-extrabold text-gray-800 mb-4">
          Welcome
        </h1>
        <p className="text-gray-600 mb-8 text-lg">
          
        </p>

        {user ? (
          <>
            <p className="text-gray-700 mb-6">
              You’re logged in as{" "}
              <span className="font-semibold text-indigo-600">{user.email}</span>
            </p>
            <button
              onClick={() => router.push("/dashboard")}
              className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition duration-300 shadow-md"
            >
              Go to Dashboard
            </button>
          </>
        ) : (
          <div className="flex justify-center gap-6">
            <button
              onClick={() => router.push("/register")}
              className="bg-green-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-600 transition duration-300 shadow-md"
            >
              Sign Up
            </button>

            <button
              onClick={() => router.push("/login")}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-300 shadow-md"
            >
              Log In
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
