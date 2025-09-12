"use client";

import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabaseClient";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { User, LogOut, Activity } from "lucide-react";

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Example analytics data
  const data = [
    { name: "Mon", logins: 5 },
    { name: "Tue", logins: 8 },
    { name: "Wed", logins: 3 },
    { name: "Thu", logins: 10 },
    { name: "Fri", logins: 6 },
  ];

  useEffect(() => {
    const getUser = async () => {
      const { data } = await supabase.auth.getUser();
      if (data?.user) {
        // fetch registry username
        const { data: registry } = await supabase
          .from("registry")
          .select("username")
          .eq("id", data.user.id)
          .single();

        setUser({
          email: data.user.email,
          username: registry?.username || "New User",
        });
      }
      setLoading(false);
    };
    getUser();
  }, []);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    window.location.href = "/";
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <p className="text-gray-600">Loading dashboard...</p>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-blue-900">
      {/* Top Navbar */}
      <header className="flex justify-between items-center bg-white shadow px-6 py-4">
        <h1 className="text-xl font-bold">DASHBOARD</h1>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <User className="w-5 h-5 text-blue-600" />
            <span className="font-medium">{user?.username}</span>
          </div>
          <button
            onClick={handleSignOut}
            className="flex items-center gap-2 bg-red-500 text-white px-3 py-2 rounded-lg hover:bg-red-600 transition"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </header>

      {/* Dashboard Content */}
      <section className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Stat Cards */}
        <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
          <h2 className="text-gray-600 text-sm">Active Users</h2>
          <p className="text-2xl font-bold mt-2">1,245</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
          <h2 className="text-gray-600 text-sm">Total Logins</h2>
          <p className="text-2xl font-bold mt-2">8,932</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
          <h2 className="text-gray-600 text-sm">Server Status</h2>
          <div className="flex items-center gap-2 mt-2 text-green-600">
            <Activity className="w-5 h-5" />
            <span>All systems operational</span>
          </div>
        </div>
      </section>

      {/* Charts */}
      <section className="p-6">
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-lg font-bold mb-0">Login Activity</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="logins" fill="#3b82f6" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>
    </main>
  );
}