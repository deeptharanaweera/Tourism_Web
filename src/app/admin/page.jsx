"use client";

import { useAuth } from "@/context/AuthContext";
import { useTheme } from "@/context/ThemeContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { FiBarChart, FiCalendar, FiLogOut, FiMapPin, FiSettings, FiUsers } from "react-icons/fi";

export default function AdminDashboardPage() {
  const { user, logout, loading } = useAuth();
  const { theme } = useTheme();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/admin/login");
    }
  }, [user, loading, router]);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className={`p-8 rounded-2xl transition-all duration-300 ${
        theme === "dark" ? "bg-gray-800" : "bg-white"
      }`}>
        <div className="flex items-center space-x-3">
          <div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          <span className={`transition-colors duration-300 ${
            theme === "dark" ? "text-gray-300" : "text-gray-600"
          }`}>Loading...</span>
        </div>
      </div>
    </div>
  );
  
  if (!user) return null;

  const handleLogout = async () => {
    try {
      await logout();
      router.replace("/admin/login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className={`flex items-center justify-between mb-8 p-6 rounded-2xl transition-all duration-300 ${
          theme === "dark" 
            ? "bg-gray-800 border border-gray-700 shadow-gray-900/50" 
            : "bg-white border border-gray-200 shadow-gray-200/50"
        }`}>
          <div>
            <h1 className={`text-3xl font-bold mb-2 transition-colors duration-300 ${
              theme === "dark" ? "text-gray-100" : "text-gray-900"
            }`}>
              Admin Dashboard
            </h1>
            <p className={`transition-colors duration-300 ${
              theme === "dark" ? "text-gray-400" : "text-gray-600"
            }`}>
              Welcome back, {user.email}
            </p>
          </div>
          
          <button 
            onClick={handleLogout}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-300 transform hover:scale-105 ${
              theme === "dark"
                ? "bg-red-600 hover:bg-red-500 text-white shadow-lg shadow-red-500/25"
                : "bg-red-600 hover:bg-red-500 text-white shadow-lg shadow-red-500/25"
            }`}
          >
            <FiLogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className={`p-6 rounded-2xl border transition-all duration-300 transform hover:scale-105 ${
            theme === "dark"
              ? "bg-gray-800 border-gray-700 hover:border-blue-500 hover:shadow-blue-500/20"
              : "bg-white border-gray-200 hover:border-blue-400 hover:shadow-blue-500/10"
          }`}>
            <div className="flex items-center justify-between">
              <div>
                <p className={`text-sm font-medium transition-colors duration-300 ${
                  theme === "dark" ? "text-gray-400" : "text-gray-600"
                }`}>Total Tours</p>
                <p className={`text-2xl font-bold transition-colors duration-300 ${
                  theme === "dark" ? "text-gray-100" : "text-gray-900"
                }`}>24</p>
              </div>
              <div className={`p-3 rounded-full transition-all duration-300 ${
                theme === "dark" ? "bg-blue-500/20" : "bg-blue-100"
              }`}>
                <FiMapPin className={`w-6 h-6 transition-all duration-300 ${
                  theme === "dark" ? "text-blue-400" : "text-blue-600"
                }`} />
              </div>
            </div>
          </div>

          <div className={`p-6 rounded-2xl border transition-all duration-300 transform hover:scale-105 ${
            theme === "dark"
              ? "bg-gray-800 border-gray-700 hover:border-green-500 hover:shadow-green-500/20"
              : "bg-white border-gray-200 hover:border-green-400 hover:shadow-green-500/10"
          }`}>
            <div className="flex items-center justify-between">
              <div>
                <p className={`text-sm font-medium transition-colors duration-300 ${
                  theme === "dark" ? "text-gray-400" : "text-gray-600"
                }`}>Active Bookings</p>
                <p className={`text-2xl font-bold transition-colors duration-300 ${
                  theme === "dark" ? "text-gray-100" : "text-gray-900"
                }`}>156</p>
              </div>
              <div className={`p-3 rounded-full transition-all duration-300 ${
                theme === "dark" ? "bg-green-500/20" : "bg-green-100"
              }`}>
                <FiCalendar className={`w-6 h-6 transition-all duration-300 ${
                  theme === "dark" ? "text-green-400" : "text-green-600"
                }`} />
              </div>
            </div>
          </div>

          <div className={`p-6 rounded-2xl border transition-all duration-300 transform hover:scale-105 ${
            theme === "dark"
              ? "bg-gray-800 border-gray-700 hover:border-purple-500 hover:shadow-purple-500/20"
              : "bg-white border-gray-200 hover:border-purple-400 hover:shadow-purple-500/10"
          }`}>
            <div className="flex items-center justify-between">
              <div>
                <p className={`text-sm font-medium transition-colors duration-300 ${
                  theme === "dark" ? "text-gray-400" : "text-gray-600"
                }`}>Total Travelers</p>
                <p className={`text-2xl font-bold transition-colors duration-300 ${
                  theme === "dark" ? "text-gray-100" : "text-gray-900"
                }`}>2,847</p>
              </div>
              <div className={`p-3 rounded-full transition-all duration-300 ${
                theme === "dark" ? "bg-purple-500/20" : "bg-purple-100"
              }`}>
                <FiUsers className={`w-6 h-6 transition-all duration-300 ${
                  theme === "dark" ? "text-purple-400" : "text-purple-600"
                }`} />
              </div>
            </div>
          </div>

          <div className={`p-6 rounded-2xl border transition-all duration-300 transform hover:scale-105 ${
            theme === "dark"
              ? "bg-gray-800 border-gray-700 hover:border-orange-500 hover:shadow-orange-500/20"
              : "bg-white border-gray-200 hover:border-orange-400 hover:shadow-orange-500/10"
          }`}>
            <div className="flex items-center justify-between">
              <div>
                <p className={`text-sm font-medium transition-colors duration-300 ${
                  theme === "dark" ? "text-gray-400" : "text-gray-600"
                }`}>Revenue</p>
                <p className={`text-2xl font-bold transition-colors duration-300 ${
                  theme === "dark" ? "text-gray-100" : "text-gray-900"
                }`}>$45.2K</p>
              </div>
              <div className={`p-3 rounded-full transition-all duration-300 ${
                theme === "dark" ? "bg-orange-500/20" : "bg-orange-100"
              }`}>
                <FiBarChart className={`w-6 h-6 transition-all duration-300 ${
                  theme === "dark" ? "text-orange-400" : "text-orange-600"
                }`} />
              </div>
            </div>
          </div>
        </div>

        {/* Content Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <section className={`border rounded-2xl p-6 transition-all duration-300 transform hover:scale-105 ${
            theme === "dark"
              ? "border-gray-700 bg-gray-800 hover:border-blue-500 hover:shadow-blue-500/20"
              : "border-gray-200 bg-white hover:border-blue-400 hover:shadow-blue-500/10"
          }`}>
            <div className="flex items-center space-x-3 mb-4">
              <div className={`p-2 rounded-lg transition-all duration-300 ${
                theme === "dark" ? "bg-blue-500/20" : "bg-blue-100"
              }`}>
                <FiMapPin className={`w-5 h-5 transition-all duration-300 ${
                  theme === "dark" ? "text-blue-400" : "text-blue-600"
                }`} />
              </div>
              <h2 className={`text-xl font-semibold transition-colors duration-300 ${
                theme === "dark" ? "text-gray-100" : "text-gray-900"
              }`}>
                Tours Management
              </h2>
            </div>
            <p className={`text-sm transition-colors duration-300 ${
              theme === "dark" ? "text-gray-300" : "text-gray-600"
            }`}>
              Create, edit and manage tour packages. Add new destinations, update pricing, and manage tour details.
            </p>
            <button className={`mt-4 px-4 py-2 rounded-lg font-medium transition-all duration-300 transform hover:scale-105 ${
              theme === "dark"
                ? "bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-500/25"
                : "bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-500/25"
            }`}>
              Manage Tours
            </button>
          </section>

          <section className={`border rounded-2xl p-6 transition-all duration-300 transform hover:scale-105 ${
            theme === "dark"
              ? "border-gray-700 bg-gray-800 hover:border-green-500 hover:shadow-green-500/20"
              : "border-gray-200 bg-white hover:border-green-400 hover:shadow-green-500/10"
          }`}>
            <div className="flex items-center space-x-3 mb-4">
              <div className={`p-2 rounded-lg transition-all duration-300 ${
                theme === "dark" ? "bg-green-500/20" : "bg-green-100"
              }`}>
                <FiCalendar className={`w-5 h-5 transition-all duration-300 ${
                  theme === "dark" ? "text-green-400" : "text-green-600"
                }`} />
              </div>
              <h2 className={`text-xl font-semibold transition-colors duration-300 ${
                theme === "dark" ? "text-gray-100" : "text-gray-900"
              }`}>
                Bookings
              </h2>
            </div>
            <p className={`text-sm transition-colors duration-300 ${
              theme === "dark" ? "text-gray-300" : "text-gray-600"
            }`}>
              View and manage customer bookings. Track reservations, update status, and handle customer inquiries.
            </p>
            <button className={`mt-4 px-4 py-2 rounded-lg font-medium transition-all duration-300 transform hover:scale-105 ${
              theme === "dark"
                ? "bg-green-600 hover:bg-green-500 text-white shadow-lg shadow-green-500/25"
                : "bg-green-600 hover:bg-green-500 text-white shadow-lg shadow-green-500/25"
            }`}>
              View Bookings
            </button>
          </section>
        </div>

        {/* Settings Section */}
        <div className={`mt-8 border rounded-2xl p-6 transition-all duration-300 ${
          theme === "dark"
            ? "border-gray-700 bg-gray-800"
            : "border-gray-200 bg-white"
        }`}>
          <div className="flex items-center space-x-3 mb-4">
            <div className={`p-2 rounded-lg transition-all duration-300 ${
              theme === "dark" ? "bg-gray-500/20" : "bg-gray-100"
            }`}>
              <FiSettings className={`w-5 h-5 transition-all duration-300 ${
                theme === "dark" ? "text-gray-400" : "text-gray-600"
              }`} />
            </div>
            <h2 className={`text-xl font-semibold transition-colors duration-300 ${
              theme === "dark" ? "text-gray-100" : "text-gray-900"
            }`}>
              System Settings
            </h2>
          </div>
          <p className={`text-sm transition-colors duration-300 ${
            theme === "dark" ? "text-gray-300" : "text-gray-600"
          }`}>
            Configure system preferences, manage user accounts, and customize dashboard settings.
          </p>
        </div>
      </div>
    </div>
  );
} 