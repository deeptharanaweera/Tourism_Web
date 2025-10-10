"use client";

import { useAuth } from "@/context/AuthContext";
import { useTheme } from "@/context/ThemeContext";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { FiEye, FiEyeOff, FiLock, FiMail, FiPhone, FiUser } from "react-icons/fi";

export default function SignupPage() {
    const { signup, user, error } = useAuth();
    const { theme } = useTheme();
    const router = useRouter();
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [phone, setPhone] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [localError, setLocalError] = useState("");
    const [showPassword, setShowPassword] = useState(false);



    useEffect(() => {
        // If the user is already logged in, redirect them.
        if (user) {
            // Note: It's better to redirect to a dashboard or home page, not login.
            router.replace("/admin"); // Or "/" or "/profile"
        }
    }, [user, router]);

    const onSubmit = async (e) => {
        e.preventDefault();
        setLocalError("");
        setSubmitting(true);
        try {
            await signup(email, password, firstName, lastName, phone);
            router.replace("/login");
        } catch (e) {
            setLocalError(e?.message || "Signup failed");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <div 
                    className="w-full h-full bg-cover bg-center bg-no-repeat"
                    style={{
                        backgroundImage: `url('https://www.colombocourthotel.com/colombocourthotelblog/wp-content/uploads/sites/4/2019/06/9dc45e8efc7ef0ff8051c244e808bb1a.jpg')`
                    }}
                />
                {/* Overlay for better text readability */}
                <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>
            </div>
            
            {/* Content - Centered */}
            <div className="relative z-10 w-full max-w-2xl">
                <div className={`w-full p-6 sm:p-8 rounded-2xl shadow-xl transition-all duration-300 ${theme === "dark"
                    ? "bg-gray-800/90 border border-gray-700 shadow-gray-900/50 backdrop-blur-md"
                    : "bg-white/90 border border-gray-200 shadow-gray-200/50 backdrop-blur-md"
                    }`}>
                <div className="text-center mb-8">
                    <h1 className={`text-2xl sm:text-3xl font-bold mb-2 transition-colors duration-300 ${theme === "dark" ? "text-gray-100" : "text-gray-900"
                        }`}>
                        Signup
                    </h1>
                    <p className={`text-sm sm:text-base transition-colors duration-300 ${theme === "dark" ? "text-gray-400" : "text-gray-600"
                        }`}>
                        Create your account to get started
                    </p>
                </div>

                <form onSubmit={onSubmit} className="space-y-4 sm:space-y-6">
                    {/* Name fields in a responsive grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                        <div className="space-y-2">
                            <label className={`block text-sm font-medium transition-colors duration-300 ${theme === "dark" ? "text-gray-300" : "text-gray-700"
                                }`}>
                                First Name
                            </label>
                            <div className="relative">
                                <FiUser className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 transition-colors duration-300 ${theme === "dark" ? "text-gray-400" : "text-gray-500"
                                    }`} />
                                <input
                                    type="text"
                                    className={`w-full pl-10 pr-4 py-3 border rounded-lg transition-all duration-300 focus:ring-2 focus:ring-offset-0 ${theme === "dark"
                                        ? "bg-gray-700 border-gray-600 text-gray-100 placeholder-gray-400 focus:ring-blue-500 focus:border-blue-500"
                                        : "bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:ring-blue-500 focus:border-blue-500"
                                        }`}
                                    placeholder="Enter your first name"
                                    value={firstName}
                                    onChange={(e) => setFirstName(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className={`block text-sm font-medium transition-colors duration-300 ${theme === "dark" ? "text-gray-300" : "text-gray-700"
                                }`}>
                                Last Name
                            </label>
                            <div className="relative">
                                <FiUser className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 transition-colors duration-300 ${theme === "dark" ? "text-gray-400" : "text-gray-500"
                                    }`} />
                                <input
                                    type="text"
                                    className={`w-full pl-10 pr-4 py-3 border rounded-lg transition-all duration-300 focus:ring-2 focus:ring-offset-0 ${theme === "dark"
                                        ? "bg-gray-700 border-gray-600 text-gray-100 placeholder-gray-400 focus:ring-blue-500 focus:border-blue-500"
                                        : "bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:ring-blue-500 focus:border-blue-500"
                                        }`}
                                    placeholder="Enter your last name"
                                    value={lastName}
                                    onChange={(e) => setLastName(e.target.value)}
                                    required
                                />
                            </div>
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className={`block text-sm font-medium transition-colors duration-300 ${theme === "dark" ? "text-gray-300" : "text-gray-700"
                            }`}>
                            Email Address
                        </label>
                        <div className="relative">
                            <FiMail className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 transition-colors duration-300 ${theme === "dark" ? "text-gray-400" : "text-gray-500"
                                }`} />
                            <input
                                type="email"
                                className={`w-full pl-10 pr-4 py-3 border rounded-lg transition-all duration-300 focus:ring-2 focus:ring-offset-0 ${theme === "dark"
                                    ? "bg-gray-700 border-gray-600 text-gray-100 placeholder-gray-400 focus:ring-blue-500 focus:border-blue-500"
                                    : "bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:ring-blue-500 focus:border-blue-500"
                                    }`}
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                    </div>
                    
                    <div className="space-y-2">
                        <label className={`block text-sm font-medium transition-colors duration-300 ${theme === "dark" ? "text-gray-300" : "text-gray-700"
                            }`}>
                            Password
                        </label>
                        <div className="relative">
                            <FiLock className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 transition-colors duration-300 ${theme === "dark" ? "text-gray-400" : "text-gray-500"
                                }`} />
                            <input
                                type={showPassword ? "text" : "password"}
                                className={`w-full pl-10 pr-12 py-3 border rounded-lg transition-all duration-300 focus:ring-2 focus:ring-offset-0 ${theme === "dark"
                                    ? "bg-gray-700 border-gray-600 text-gray-100 placeholder-gray-400 focus:ring-blue-500 focus:border-blue-500"
                                    : "bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:ring-blue-500 focus:border-blue-500"
                                    }`}
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className={`absolute right-3 top-1/2 transform -translate-y-1/2 p-1 rounded transition-all duration-300 hover:scale-110 ${theme === "dark"
                                    ? "text-gray-400 hover:text-gray-300 hover:bg-gray-600"
                                    : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"
                                    }`}
                            >
                                {showPassword ? <FiEyeOff className="w-4 h-4" /> : <FiEye className="w-4 h-4" />}
                            </button>
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className={`block text-sm font-medium transition-colors duration-300 ${theme === "dark" ? "text-gray-300" : "text-gray-700"
                            }`}>
                            Phone Number
                        </label>
                        <div className="relative">
                            <FiPhone className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 transition-colors duration-300 ${theme === "dark" ? "text-gray-400" : "text-gray-500"
                                }`} />
                            <input
                                type="tel"
                                className={`w-full pl-10 pr-4 py-3 border rounded-lg transition-all duration-300 focus:ring-2 focus:ring-offset-0 ${theme === "dark"
                                    ? "bg-gray-700 border-gray-600 text-gray-100 placeholder-gray-400 focus:ring-blue-500 focus:border-blue-500"
                                    : "bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:ring-blue-500 focus:border-blue-500"
                                    }`}
                                placeholder="Enter your phone number"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    {(localError || error) && (
                        <div className={`p-4 rounded-lg border transition-all duration-300 ${theme === "dark"
                            ? "bg-red-900/20 border-red-700/50 text-red-300"
                            : "bg-red-50 border-red-200 text-red-700"
                            }`}>
                            <p className="text-sm">{localError || error?.message}</p>
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={submitting}
                        className={`w-full py-3 px-4 rounded-lg font-medium transition-all duration-300 transform hover:scale-105 disabled:opacity-60 disabled:cursor-not-allowed ${theme === "dark"
                            ? "bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-500/25"
                            : "bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-500/25"
                            }`}
                    >
                        {submitting ? (
                            <div className="flex items-center justify-center space-x-2">
                                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                <span>Signing up...</span>
                            </div>
                        ) : (
                            "Sign up"
                        )}
                    </button>
                </form>

                <div className="mt-6 text-center">
                    <p className={`text-sm transition-colors duration-300 ${theme === "dark" ? "text-gray-400" : "text-gray-600"
                        }`}>
                        Already have an account?{" "}
                        <a 
                            href="/login" 
                            className={`font-medium hover:underline transition-colors duration-300 ${theme === "dark" ? "text-blue-400 hover:text-blue-300" : "text-blue-600 hover:text-blue-500"
                            }`}
                        >
                            Sign in
                        </a>
                    </p>
                </div>
                </div>
            </div>
        </div>
    );
} 