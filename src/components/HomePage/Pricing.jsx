"use client";

import { useTheme } from '@/context/ThemeContext';

export default function Pricing() {
  const { theme } = useTheme();
  
  return (
    <div>
        <section className="py-20">
            <div className="max-w-7xl mx-auto px-5 sm:px-10 md:px-12 lg:px-5">
                <div className="flex flex-col space-y-12">
                    <div className="flex gap-10 flex-col items-center">
                        <div className="mx-auto max-w-3xl text-center space-y-8">
                            <span className={`border px-3 py-0.5 rounded-full transition-all duration-300 ${
                                theme === "dark" 
                                    ? "border-gray-600 text-gray-300 bg-gray-800" 
                                    : "border-gray-200 text-gray-600 bg-gray-50"
                            }`}>
                                Tour Packages
                            </span>
                            <h1 className={`text-3xl md:text-4xl xl:text-5xl font-bold transition-colors duration-300 ${
                                theme === "dark" ? "text-gray-100" : "text-gray-900"
                            }`}>
                                Unforgettable Sri Lankan Packages
                            </h1>
                        </div>
                        <p className={`text-center max-w-2xl mx-auto transition-colors duration-300 ${
                            theme === "dark" ? "text-gray-300" : "text-gray-600"
                        }`}>
                            We offer a variety of curated tour packages to suit every traveler's dream. Explore our popular options or contact us for a fully customized itinerary.
                        </p>
                    </div>
                    
                    <div className="grid grid-cols-1 gap-8 items-start md:grid-cols-2 lg:grid-cols-3">
                        {/* Package 1: Cultural Triangle Discovery */}
                        <div className={`p-5 sm:p-6 md:p-8 xl:p-10 border flex flex-col rounded-3xl h-full transition-all duration-300 transform hover:-translate-y-2 hover:shadow-xl ${
                            theme === "dark"
                                ? "border-gray-700 bg-gray-800 hover:border-blue-400 hover:shadow-blue-500/20"
                                : "border-gray-200 bg-white hover:border-blue-400 hover:shadow-blue-500/10"
                        }`}>
                            <span className={`font-semibold text-2xl transition-colors duration-300 ${
                                theme === "dark" ? "text-gray-100" : "text-gray-900"
                            }`}>
                                Cultural Discovery
                            </span>
                            <div className="mt-2 flex items-baseline gap-x-2">
                                <span className={`text-3xl md:text-4xl font-bold transition-colors duration-300 ${
                                    theme === "dark" ? "text-blue-400" : "text-blue-600"
                                }`}>$850</span>
                                <span className={`transition-colors duration-300 ${
                                    theme === "dark" ? "text-blue-400" : "text-blue-500"
                                }`}>/ person</span>
                            </div>
                            <p className={`mt-5 sm:mt-6 transition-colors duration-300 ${
                                theme === "dark" ? "text-gray-300" : "text-gray-600"
                            }`}>
                                A 5-day express tour covering the essential ancient wonders of Sri Lanka's cultural heartland.
                            </p>
                            <ul className="flex flex-col space-y-3 mt-5 sm:mt-6 flex-1">
                                <li className="flex items-center gap-x-3">
                                    <span className={`transition-colors duration-300 ${
                                        theme === "dark" ? "text-blue-400" : "text-blue-600"
                                    }`}>
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                                            <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                                        </svg>                                    
                                    </span>
                                    <span className={`transition-colors duration-300 ${
                                        theme === "dark" ? "text-gray-300" : "text-gray-600"
                                    }`}>5 Days / 4 Nights</span>
                                </li>
                                <li className="flex items-center gap-x-3">
                                    <span className={`transition-colors duration-300 ${
                                        theme === "dark" ? "text-blue-400" : "text-blue-600"
                                    }`}>
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                                            <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                                        </svg>                                    
                                    </span>
                                    <span className={`transition-colors duration-300 ${
                                        theme === "dark" ? "text-gray-300" : "text-gray-600"
                                    }`}>Comfortable 3-Star Hotels</span>
                                </li>
                                <li className="flex items-center gap-x-3">
                                    <span className={`transition-colors duration-300 ${
                                        theme === "dark" ? "text-blue-400" : "text-blue-600"
                                    }`}>
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                                            <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                                        </svg>                                    
                                    </span>
                                    <span className={`transition-colors duration-300 ${
                                        theme === "dark" ? "text-gray-300" : "text-gray-600"
                                    }`}>Private A/C Vehicle</span>
                                </li>
                                <li className="flex items-center gap-x-3">
                                    <span className={`transition-colors duration-300 ${
                                        theme === "dark" ? "text-blue-400" : "text-blue-600"
                                    }`}>
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                                            <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                                        </svg>                                    
                                    </span>
                                    <span className={`transition-colors duration-300 ${
                                        theme === "dark" ? "text-gray-300" : "text-gray-600"
                                    }`}>Visit Sigiriya & Kandy</span>
                                </li>
                            </ul>
                            <div className="mt-6 sm:mt-8">
                                <button className={`transition-all duration-300 ease-linear h-12 rounded-full px-6 w-full flex items-center gap-x-3 justify-center transform hover:scale-105 hover:shadow-lg ${
                                    theme === "dark"
                                        ? "bg-blue-600 hover:bg-blue-500 text-white"
                                        : "bg-gray-800 hover:bg-gray-700 text-white"
                                }`}>
                                    View Itinerary
                                </button>
                            </div>
                        </div>

                        {/* Package 2: Sri Lanka Highlights (Most Popular) */}
                        <div className={`p-5 sm:p-6 md:p-8 xl:p-10 rounded-3xl border flex flex-col h-full transition-all duration-300 transform hover:-translate-y-2 hover:shadow-xl ${
                            theme === "dark"
                                ? "bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700 hover:border-blue-400 hover:shadow-blue-500/20"
                                : "bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200 hover:border-blue-400 hover:shadow-blue-500/10"
                        }`}>
                            <div className="flex justify-between items-start">
                                <span className={`font-semibold text-2xl transition-colors duration-300 ${
                                    theme === "dark" ? "text-gray-100" : "text-gray-900"
                                }`}>
                                    Island Highlights
                                </span>
                                <span className="px-3 py-1 text-sm rounded-full bg-blue-600 text-white font-semibold animate-pulse">
                                    Popular
                                </span>
                            </div>
                            <div className={`mt-2 flex items-baseline gap-x-2 transition-colors duration-300 ${
                                theme === "dark" ? "text-white" : "text-gray-900"
                            }`}>
                                <span className={`text-3xl md:text-4xl font-bold transition-colors duration-300 ${
                                    theme === "dark" ? "text-blue-400" : "text-blue-600"
                                }`}>$1500</span>
                                <span className={`transition-colors duration-300 ${
                                    theme === "dark" ? "text-gray-300" : "text-gray-600"
                                }`}>/ person</span>
                            </div>
                            <p className={`mt-5 sm:mt-6 transition-colors duration-300 ${
                                theme === "dark" ? "text-gray-200" : "text-gray-600"
                            }`}>
                                A 10-day adventure capturing the best of Sri Lanka, from misty mountains and wildlife to ancient culture.
                            </p>
                            <ul className="flex flex-col space-y-3 mt-5 sm:mt-6 flex-1">
                                <li className="flex items-center gap-x-3">
                                    <span className="text-blue-500">
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                                            <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                                        </svg> 
                                    </span>
                                    <span className={`transition-colors duration-300 ${
                                        theme === "dark" ? "text-gray-300" : "text-gray-600"
                                    }`}>10 Days / 9 Nights</span>
                                </li>
                                <li className="flex items-center gap-x-3">
                                    <span className="text-blue-500">
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                                            <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                                        </svg> 
                                    </span>
                                    <span className={`transition-colors duration-300 ${
                                        theme === "dark" ? "text-gray-300" : "text-gray-600"
                                    }`}>Premium 4-Star Hotels</span>
                                </li>
                                <li className="flex items-center gap-x-3">
                                    <span className="text-blue-500">
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                                            <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                                        </svg> 
                                    </span>
                                    <span className={`transition-colors duration-300 ${
                                        theme === "dark" ? "text-gray-300" : "text-gray-600"
                                    }`}>Scenic Train Ride to Ella</span>
                                </li>
                                <li className="flex items-center gap-x-3">
                                    <span className="text-blue-500">
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                                            <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                                        </svg> 
                                    </span>
                                    <span className={`transition-colors duration-300 ${
                                        theme === "dark" ? "text-gray-300" : "text-gray-600"
                                    }`}>Yala National Park Safari</span>
                                </li>
                                <li className="flex items-center gap-x-3">
                                    <span className="text-blue-500">
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                                            <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                                        </svg> 
                                    </span>
                                    <span className={`transition-colors duration-300 ${
                                        theme === "dark" ? "text-gray-300" : "text-gray-600"
                                    }`}>English-Speaking Chauffeur</span>
                                </li>
                            </ul>
                            <div className="mt-6 sm:mt-8">
                                <button className={`transition-all duration-300 ease-linear h-12 rounded-full px-6 w-full flex items-center gap-x-3 justify-center transform hover:scale-105 hover:shadow-lg ${
                                    theme === "dark"
                                        ? "bg-white hover:bg-gray-100 text-gray-900"
                                        : "bg-blue-600 hover:bg-blue-500 text-white"
                                }`}>
                                    Explore Package
                                </button>
                            </div>
                        </div>

                        {/* Package 3: Ultimate Island Experience */}
                        <div className={`p-5 sm:p-6 md:p-8 xl:p-10 border flex flex-col rounded-3xl h-full md:col-span-2 lg:col-span-1 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-xl ${
                            theme === "dark"
                                ? "border-gray-700 bg-gray-800 hover:border-purple-400 hover:shadow-purple-500/20"
                                : "border-gray-200 bg-white hover:border-purple-400 hover:shadow-purple-500/10"
                        }`}>
                            <span className={`font-semibold text-2xl transition-colors duration-300 ${
                                theme === "dark" ? "text-gray-100" : "text-gray-900"
                            }`}>
                                Ultimate Experience
                            </span>
                            <div className="mt-2 flex items-baseline gap-x-2">
                                <span className={`text-3xl md:text-4xl font-bold transition-colors duration-300 ${
                                    theme === "dark" ? "text-purple-400" : "text-purple-600"
                                }`}>$2400</span>
                                <span className={`transition-colors duration-300 ${
                                    theme === "dark" ? "text-purple-400" : "text-purple-500"
                                }`}>/ person</span>
                            </div>
                            <p className={`mt-5 sm:mt-6 transition-colors duration-300 ${
                                theme === "dark" ? "text-gray-300" : "text-gray-600"
                            }`}>
                                The complete 14-day luxury tour. Indulge in the finest hotels, exclusive experiences, and relax on pristine beaches.
                            </p>
                            <ul className="flex flex-col space-y-3 mt-5 sm:mt-6 flex-1">
                                <li className="flex items-center gap-x-3">
                                    <span className={`transition-colors duration-300 ${
                                        theme === "dark" ? "text-purple-400" : "text-purple-600"
                                    }`}>
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                                            <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                                        </svg>                                    
                                    </span>
                                    <span className={`transition-colors duration-300 ${
                                        theme === "dark" ? "text-gray-300" : "text-gray-600"
                                    }`}>14 Days / 13 Nights</span>
                                </li>
                                <li className="flex items-center gap-x-3">
                                    <span className={`transition-colors duration-300 ${
                                        theme === "dark" ? "text-purple-400" : "text-purple-600"
                                    }`}>
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                                            <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                                        </svg>                                    
                                    </span>
                                    <span className={`transition-colors duration-300 ${
                                        theme === "dark" ? "text-gray-300" : "text-gray-600"
                                    }`}>Luxury 5-Star & Boutique Hotels</span>
                                </li>
                                <li className="flex items-center gap-x-3">
                                    <span className={`transition-colors duration-300 ${
                                        theme === "dark" ? "text-purple-400" : "text-purple-600"
                                    }`}>
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                                            <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                                        </svg>                                    
                                    </span>
                                    <span className={`transition-colors duration-300 ${
                                        theme === "dark" ? "text-gray-300" : "text-gray-600"
                                    }`}>Whale Watching in Mirissa</span>
                                </li>
                                <li className="flex items-center gap-x-3">
                                    <span className={`transition-colors duration-300 ${
                                        theme === "dark" ? "text-purple-400" : "text-purple-600"
                                    }`}>
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                                            <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                                        </svg>                                    
                                    </span>
                                    <span className={`transition-colors duration-300 ${
                                        theme === "dark" ? "text-gray-300" : "text-gray-600"
                                    }`}>Beach Resort Relaxation</span>
                                </li>
                            </ul>
                            <div className="mt-6 sm:mt-8">
                                <button className={`transition-all duration-300 ease-linear h-12 rounded-full px-6 w-full flex items-center gap-x-3 justify-center transform hover:scale-105 hover:shadow-lg ${
                                    theme === "dark"
                                        ? "bg-purple-600 hover:bg-purple-500 text-white"
                                        : "bg-gray-800 hover:bg-gray-700 text-white"
                                }`}>
                                    Customize Tour
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </div>
  )
}
