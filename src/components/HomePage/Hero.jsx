"use client";

import { useTheme } from '@/context/ThemeContext';

export default function Hero() {
    const { theme } = useTheme();
    
    return (
        <div>
            {/* Hero Section */}
            <section className="py-4 mt-14 sm:mt-16 lg:mt-0">
                <div className="mx-auto lg:max-w-7xl w-full px-5 sm:px-10 md:px-12 lg:px-5 grid lg:grid-cols-2 lg:items-center gap-10">
                    <div className="flex flex-col space-y-8 sm:space-y-10 text-center lg:text-left max-w-2xl md:max-w-3xl mx-auto lg:items-start">
                        <h1 className={`font-semibold leading-tight text-4xl sm:text-5xl lg:text-6xl transition-colors duration-300 ${
                            theme === "dark" ? "text-gray-100" : "text-gray-900"
                        }`}>
                            Discover the Wonder of{' '}
                            <span className={`text-transparent bg-clip-text transition-all duration-500 ${
                                theme === "dark" 
                                    ? "bg-gradient-to-tr from-blue-400 to-purple-500" 
                                    : "bg-gradient-to-tr from-pink-600 to-orange-600"
                            }`}>
                                Sri Lanka.
                            </span>
                        </h1>
                        
                        <p className={`flex tracking-tight md:font-normal max-w-xl mx-auto lg:max-w-none transition-colors duration-300 ${
                            theme === "dark" ? "text-gray-300" : "text-gray-600"
                        }`}>
                            From sun-kissed beaches to misty tea plantations, and ancient temples to lush wildlife parks, explore the Pearl of the Indian Ocean. Your unforgettable adventure begins here.
                        </p>
                        
                        <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 w-full">
                            <a 
                                href="#" 
                                className={`px-6 items-center h-12 rounded-3xl transition-all duration-300 ease-linear flex justify-center w-full sm:w-auto transform hover:scale-105 hover:shadow-lg ${
                                    theme === "dark"
                                        ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:from-blue-600 hover:to-purple-700"
                                        : "bg-gradient-to-r from-pink-500 to-orange-500 text-white hover:from-pink-600 hover:to-orange-600"
                                }`}
                            >
                                Plan Your Trip
                            </a>
                            
                            <a 
                                href="#" 
                                className={`px-6 items-center h-12 rounded-3xl border transition-all duration-300 ease-linear flex justify-center w-full sm:w-auto transform hover:scale-105 hover:shadow-lg ${
                                    theme === "dark"
                                        ? "border-gray-600 text-gray-300 bg-gray-800 hover:bg-gray-700 hover:border-gray-500"
                                        : "border-gray-200 text-gray-700 bg-gray-50 hover:bg-gray-100 hover:border-gray-300"
                                }`}
                            >
                                View Packages
                            </a>
                        </div>
                        
                        <div className="mt-5 w-full">
                            <h2 className={`text-sm font-semibold text-center lg:text-left mb-4 transition-colors duration-300 ${
                                theme === "dark" ? "text-gray-400" : "text-gray-500"
                            }`}>
                                AS FEATURED IN
                            </h2>
                            
                            <div className="flex items-center justify-center flex-wrap gap-4 lg:justify-start">
                                <a href="#" target="_blank" rel="noopener noreferrer" className="transition-transform duration-300 hover:scale-110">
                                    <span className="sr-only">Lonely Planet</span>
                                    <img 
                                        src="https://img.favpng.com/11/12/14/travel-sri-lanka-click-travel-mate-hiking-tourism-travel-agent-zUpQxg4i.jpg" 
                                        alt="Lonely Planet logo" 
                                        className={`h-8 w-auto transition-all duration-300 ${
                                            theme === "dark" ? "grayscale brightness-75" : "grayscale"
                                        }`} 
                                    />
                                </a>
                                
                                <a href="#" target="_blank" rel="noopener noreferrer" className="transition-transform duration-300 hover:scale-110">
                                    <span className="sr-only">National Geographic</span>
                                    <img 
                                        src="https://www.thesailor.lk/img/services/InbondTravel.jpg" 
                                        alt="National Geographic logo" 
                                        className={`h-8 w-auto transition-all duration-300 ${
                                            theme === "dark" ? "grayscale brightness-75" : "grayscale"
                                        }`} 
                                    />
                                </a>
                                
                                <a href="#" target="_blank" rel="noopener noreferrer" className="transition-transform duration-300 hover:scale-110">
                                    <span className="sr-only">Condé Nast Traveler</span>
                                    <img 
                                        src="https://static.wikia.nocookie.net/logopedia/images/e/e6/Cond%C3%A9_Nast_Traveler_old.png/revision/latest?cb=20220113153429" 
                                        alt="Condé Nast Traveler logo" 
                                        className={`h-8 w-auto transition-all duration-300 ${
                                            theme === "dark" ? "grayscale brightness-75" : "grayscale"
                                        }`} 
                                    />
                                </a>
                                
                                <a href="#" target="_blank" rel="noopener noreferrer" className="transition-transform duration-300 hover:scale-110">
                                    <span className="sr-only">TripAdvisor</span>
                                    <img 
                                        src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/02/TripAdvisor_Logo.svg/2560px-TripAdvisor_Logo.svg.png" 
                                        alt="TripAdvisor logo" 
                                        className={`h-8 w-auto transition-all duration-300 ${
                                            theme === "dark" ? "grayscale brightness-75" : "grayscale"
                                        }`} 
                                    />
                                </a>
                            </div>
                        </div>
                    </div>
                    
                    <div className="flex aspect-square lg:aspect-auto lg:h-[35rem] relative">
                        {/* Main Image */}
                        <div className={`w-3/5 h-[80%] rounded-3xl overflow-clip border-8 z-30 transition-all duration-300 hover:scale-105 ${
                            theme === "dark" ? "border-gray-700 shadow-2xl" : "border-gray-200 shadow-lg"
                        }`}>
                            <img 
                                src="https://i.natgeofe.com/n/0a6facf5-2d64-4603-8a8e-b2bd5fbba709/03-sigiriya-rock.jpg" 
                                alt="Sigiriya Rock Fortress in Sri Lanka" 
                                width="300" 
                                className="w-full h-full object-cover z-30 transition-transform duration-500 hover:scale-110" 
                            />
                        </div>
                        
                        {/* Secondary Image */}
                        <div className={`absolute right-0 bottom-0 h-[calc(100%-50px)] w-4/5 rounded-3xl overflow-clip border-4 z-10 transition-all duration-300 hover:scale-105 ${
                            theme === "dark" ? "border-gray-600 shadow-2xl" : "border-gray-200 shadow-lg"
                        }`}>
                            <img 
                                src="https://t3.ftcdn.net/jpg/02/90/80/12/360_F_290801253_eiNBsEKjb2WmQpq5YEvQ4dx0t0upndXI.jpg" 
                                alt="The iconic Nine Arch Bridge in Ella, Sri Lanka" 
                                width="300" 
                                className="z-10 w-full h-full object-cover transition-transform duration-500 hover:scale-110" 
                            />
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}