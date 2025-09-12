"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");

  useEffect(() => {
    // Get username from localStorage (or replace with real session later)
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      const user = JSON.parse(storedUser);
      setUsername(user.email || "User");
    } else {
      // If no user found, redirect to login
      router.push("/login");
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("user"); // Clear session
    router.push("/login");
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600">
      <div className="bg-white p-10 rounded-2xl shadow-2xl w-full max-w-lg text-center">
        {/* Welcome */}
        <h1 className="text-3xl font-extrabold text-gray-800 mb-4">
          Welcome, <span className="text-indigo-600">{username}</span> 🎉
        </h1>
        <p className="text-gray-600 mb-8">
          You are now logged in to your dashboard.
        </p>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-600 transition duration-300 shadow-md"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
