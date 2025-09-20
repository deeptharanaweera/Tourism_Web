"use client";

import { useTheme } from '@/context/ThemeContext';

export default function Services() {
    const { theme } = useTheme();
    
    return (
        <div>
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-5 sm:px-10 md:px-12 lg:px-5 flex flex-col items-start gap-10 xl:gap-14">
                    <div className="flex flex-col gap-5 text-center sm:text-left">
                        <div className="space-y-4 max-w-2xl">
                            <span className={`font-semibold pl-6 relative before:absolute before:top-1/2 before:left-0 before:w-5 before:h-px before:rounded-full transition-all duration-300 ${
                                theme === "dark" 
                                    ? "text-blue-400 before:bg-blue-400" 
                                    : "text-blue-600 before:bg-blue-600"
                            }`}>
                                Experiences
                            </span>
                            <h1 className={`font-bold text-3xl transition-colors duration-300 ${
                                theme === "dark" ? "text-gray-100" : "text-gray-900"
                            }`}>
                                Craft Your Perfect Sri Lankan Journey
                            </h1>
                        </div>
                        <p className={`max-w-2xl transition-colors duration-300 ${
                            theme === "dark" ? "text-gray-300" : "text-gray-600"
                        }`}>
                            Whether you seek ancient wonders, thrilling wildlife encounters, or tranquil beach escapes, we offer curated experiences to make your visit unforgettable.
                        </p>
                    </div>
                    
                    <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-6 md:gap-10">

                        {/* Card 1: Cultural & Heritage Tours */}
                        <div className={`flex flex-col lg:flex-row gap-4 lg:gap-6 p-5 xl:p-7 rounded-lg border group transition-all duration-300 z-20 hover:z-30 overflow-hidden relative transform hover:-translate-y-2 ${
                            theme === "dark"
                                ? "border-gray-700 bg-gray-800 hover:border-blue-400 hover:shadow-2xl hover:shadow-blue-500/20"
                                : "border-gray-200 bg-white hover:border-blue-400 hover:shadow-xl hover:shadow-blue-500/10"
                        }`}>
                            <div className={`absolute w-40 h-10 rounded-full border-8 blur-md -z-10 -top-1 right-5 rotate-45 transition-all duration-300 ${
                                theme === "dark" ? "border-blue-500/30" : "border-blue-600/20"
                            }`}></div>
                            
                            <div className="flex min-w-max items-start">
                                <div className={`p-1.5 rounded-full shadow-sm relative transition-all duration-300 ${
                                    theme === "dark" 
                                        ? "bg-gradient-to-br from-gray-800 to-gray-700" 
                                        : "bg-gradient-to-br from-gray-100 to-neutral-300"
                                }`}>
                                    <div className={`rounded-full p-3 flex transition-all duration-300 ${
                                        theme === "dark" ? "bg-gray-700" : "bg-gray-100"
                                    }`}>
                                        <img src="https://static.vecteezy.com/system/resources/previews/004/275/063/non_2x/thuparamaya-buddhist-temple-sri-lanka-landmarks-illustration-vector.jpg" 
                                            alt="Ancient Temple Icon"
                                            className="w-10 h-10 rounded-full" />
                                    </div>
                                </div>
                            </div>
                            
                            <div className="space-y-5 flex flex-col md:flex-1 relative">
                                <h2 className={`text-xl font-semibold transition-colors duration-300 ${
                                    theme === "dark" ? "text-gray-100" : "text-gray-900"
                                }`}>
                                    Cultural & Heritage Tours
                                </h2>
                                <p className={`text-justify line-clamp-3 transition-colors duration-300 ${
                                    theme === "dark" ? "text-gray-300" : "text-gray-600"
                                }`}>
                                    Journey through time as you explore the ancient cities of Anuradhapura and Polonnaruwa, climb the legendary Sigiriya Rock Fortress, and visit the sacred Temple of the Tooth in Kandy.
                                </p>
                                <a href="#" className={`flex items-center gap-x-3 w-max transition-all duration-300 hover:scale-105 ${
                                    theme === "dark" ? "text-blue-400 hover:text-blue-300" : "text-blue-600 hover:text-blue-500"
                                }`}>
                                    Explore History
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                                        <path fillRule="evenodd" d="M5.22 14.78a.75.75 0 001.06 0l7.22-7.22v5.69a.75.75 0 001.5 0v-7.5a.75.75 0 00-.75-.75h-7.5a.75.75 0 000 1.5h5.69l-7.22 7.22a.75.75 0 000 1.06z" clipRule="evenodd" />
                                    </svg>
                                </a>
                            </div>
                        </div>

                        {/* Card 2: Wildlife & Nature Safaris */}
                        <div className={`flex flex-col lg:flex-row gap-4 lg:gap-6 p-5 xl:p-7 rounded-lg border group transition-all duration-300 z-20 hover:z-30 overflow-hidden relative transform hover:-translate-y-2 ${
                            theme === "dark"
                                ? "border-gray-700 bg-gray-800 hover:border-green-400 hover:shadow-2xl hover:shadow-green-500/20"
                                : "border-gray-200 bg-white hover:border-green-400 hover:shadow-xl hover:shadow-green-500/10"
                        }`}>
                            <div className={`absolute w-40 h-10 rounded-full border-8 blur-md -z-10 -top-1 right-5 rotate-45 transition-all duration-300 ${
                                theme === "dark" ? "border-green-500/30" : "border-green-600/20"
                            }`}></div>
                            
                            <div className="flex min-w-max items-start">
                                <div className={`p-1.5 rounded-full shadow-sm relative transition-all duration-300 ${
                                    theme === "dark" 
                                        ? "bg-gradient-to-br from-gray-800 to-gray-700" 
                                        : "bg-gradient-to-br from-gray-100 to-neutral-300"
                                }`}>
                                    <div className={`rounded-full p-3 flex transition-all duration-300 ${
                                        theme === "dark" ? "bg-gray-700" : "bg-gray-100"
                                    }`}>
                                        <img src="https://i.pinimg.com/736x/82/1c/69/821c69cbc8c374fc4b04ff45c0c3afd4.jpg" 
                                            alt="Elephant Icon"
                                            className="w-10 h-10 rounded-full" />
                                    </div>
                                </div>
                            </div>
                            
                            <div className="space-y-5 flex flex-col md:flex-1 relative">
                                <h2 className={`text-xl font-semibold transition-colors duration-300 ${
                                    theme === "dark" ? "text-gray-100" : "text-gray-900"
                                }`}>
                                    Wildlife & Nature Safaris
                                </h2>
                                <p className={`text-justify line-clamp-3 transition-colors duration-300 ${
                                    theme === "dark" ? "text-gray-300" : "text-gray-600"
                                }`}>
                                    Embark on a thrilling safari in Yala National Park to spot elusive leopards, see vast herds of elephants in Udawalawe, and witness the majestic blue whales off the coast of Mirissa.
                                </p>
                                <a href="#" className={`flex items-center gap-x-3 w-max transition-all duration-300 hover:scale-105 ${
                                    theme === "dark" ? "text-green-400 hover:text-green-300" : "text-green-600 hover:text-green-500"
                                }`}>
                                    Discover Wildlife
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                                        <path fillRule="evenodd" d="M5.22 14.78a.75.75 0 001.06 0l7.22-7.22v5.69a.75.75 0 001.5 0v-7.5a.75.75 0 00-.75-.75h-7.5a.75.75 0 000 1.5h5.69l-7.22 7.22a.75.75 0 000 1.06z" clipRule="evenodd" />
                                    </svg>
                                </a>
                            </div>
                        </div>

                        {/* Card 3: Hill Country & Tea Trails */}
                        <div className={`flex flex-col lg:flex-row gap-4 lg:gap-6 p-5 xl:p-7 rounded-lg border group transition-all duration-300 z-20 hover:z-30 overflow-hidden relative transform hover:-translate-y-2 ${
                            theme === "dark"
                                ? "border-gray-700 bg-gray-800 hover:border-purple-400 hover:shadow-2xl hover:shadow-purple-500/20"
                                : "border-gray-200 bg-white hover:border-purple-400 hover:shadow-xl hover:shadow-purple-500/10"
                        }`}>
                            <div className={`absolute w-40 h-10 rounded-full border-8 blur-md -z-10 -top-1 right-5 rotate-45 transition-all duration-300 ${
                                theme === "dark" ? "border-purple-500/30" : "border-purple-600/20"
                            }`}></div>
                            
                            <div className="flex min-w-max items-start">
                                <div className={`p-1.5 rounded-full shadow-sm relative transition-all duration-300 ${
                                    theme === "dark" 
                                        ? "bg-gradient-to-br from-gray-800 to-gray-700" 
                                        : "bg-gradient-to-br from-gray-100 to-neutral-300"
                                }`}>
                                    <div className={`rounded-full p-3 flex transition-all duration-300 ${
                                        theme === "dark" ? "bg-gray-700" : "bg-gray-100"
                                    }`}>
                                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsw0Uqs_v0hIhIcgShOVODzBWZSM3pqheDPA&s" 
                                            alt="Tea Leaf Icon"
                                            className="w-10 h-10 rounded-full" />
                                    </div>
                                </div>
                            </div>
                            
                            <div className="space-y-5 flex flex-col md:flex-1 relative">
                                <h2 className={`text-xl font-semibold transition-colors duration-300 ${
                                    theme === "dark" ? "text-gray-100" : "text-gray-900"
                                }`}>
                                    Hill Country & Tea Trails
                                </h2>
                                <p className={`text-justify line-clamp-3 transition-colors duration-300 ${
                                    theme === "dark" ? "text-gray-300" : "text-gray-600"
                                }`}>
                                    Experience the breathtaking beauty of the central highlands. Ride the scenic train to Ella, hike through lush green tea plantations in Nuwara Eliya, and discover stunning waterfalls.
                                </p>
                                <a href="#" className={`flex items-center gap-x-3 w-max transition-all duration-300 hover:scale-105 ${
                                    theme === "dark" ? "text-purple-400 hover:text-purple-300" : "text-purple-600 hover:text-purple-500"
                                }`}>
                                    See the Highlands
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                                        <path fillRule="evenodd" d="M5.22 14.78a.75.75 0 001.06 0l7.22-7.22v5.69a.75.75 0 001.5 0v-7.5a.75.75 0 00-.75-.75h-7.5a.75.75 0 000 1.5h5.69l-7.22 7.22a.75.75 0 000 1.06z" clipRule="evenodd" />
                                    </svg>
                                </a>
                            </div>
                        </div>

                        {/* Card 4: Beach & Coastal Relaxation */}
                        <div className={`flex flex-col lg:flex-row gap-4 lg:gap-6 p-5 xl:p-7 rounded-lg border group transition-all duration-300 z-20 hover:z-30 overflow-hidden relative transform hover:-translate-y-2 ${
                            theme === "dark"
                                ? "border-gray-700 bg-gray-800 hover:border-orange-400 hover:shadow-2xl hover:shadow-orange-500/20"
                                : "border-gray-200 bg-white hover:border-orange-400 hover:shadow-xl hover:shadow-orange-500/10"
                        }`}>
                            <div className={`absolute w-40 h-10 rounded-full border-8 blur-md -z-10 -top-1 right-5 rotate-45 transition-all duration-300 ${
                                theme === "dark" ? "border-orange-500/30" : "border-orange-600/20"
                            }`}></div>
                            
                            <div className="flex min-w-max items-start">
                                <div className={`p-1.5 rounded-full shadow-sm relative transition-all duration-300 ${
                                    theme === "dark" 
                                        ? "bg-gradient-to-br from-gray-800 to-gray-700" 
                                        : "bg-gradient-to-br from-gray-100 to-neutral-300"
                                }`}>
                                    <div className={`rounded-full p-3 flex transition-all duration-300 ${
                                        theme === "dark" ? "bg-gray-700" : "bg-gray-100"
                                    }`}>
                                        <img src="https://media.istockphoto.com/id/531216313/photo/idyllic-beach-sri-lanka.jpg?s=612x612&w=0&k=20&c=Zg3i_AyKqLogTq3oQG5tcsn-Wr7MiLsic54eeCRQdK0=" 
                                            alt="Palm Tree and Sun Icon"
                                            className="w-10 h-10 rounded-full" />
                                    </div>
                                </div>
                            </div>
                            
                            <div className="space-y-5 flex flex-col md:flex-1 relative">
                                <h2 className={`text-xl font-semibold transition-colors duration-300 ${
                                    theme === "dark" ? "text-gray-100" : "text-gray-900"
                                }`}>
                                    Beach & Coastal Relaxation
                                </h2>
                                <p className={`text-justify line-clamp-3 transition-colors duration-300 ${
                                    theme === "dark" ? "text-gray-300" : "text-gray-600"
                                }`}>
                                    Unwind on the pristine golden sands of Sri Lanka's southern coast. From the surf paradise of Arugam Bay to the tranquil shores of Bentota and the historic charm of Galle Fort, find your perfect coastal escape.
                                </p>
                                <a href="#" className={`flex items-center gap-x-3 w-max transition-all duration-300 hover:scale-105 ${
                                    theme === "dark" ? "text-orange-400 hover:text-orange-300" : "text-orange-600 hover:text-orange-500"
                                }`}>
                                    Find Your Beach
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                                        <path fillRule="evenodd" d="M5.22 14.78a.75.75 0 001.06 0l7.22-7.22v5.69a.75.75 0 001.5 0v-7.5a.75.75 0 00-.75-.75h-7.5a.75.75 0 000 1.5h5.69l-7.22 7.22a.75.75 0 000 1.06z" clipRule="evenodd" />
                                    </svg>
                                </a>
                            </div>
                        </div>

                    </div>
                </div>
            </section>
        </div>
    )
}