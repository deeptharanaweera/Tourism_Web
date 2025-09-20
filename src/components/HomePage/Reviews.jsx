'use client'

import { useTheme } from '@/context/ThemeContext';
import { useState } from 'react';

const testimonials = [
    {
        name: 'Emily & David',
        origin: 'London, UK',
        avatar: 'https://i1.rgstatic.net/ii/profile.image/680439073239048-1539240725767_Q512/Emily-David.jpg',
        image: 'https://www.civitatis.com/f/sri-lanka/ella/safari-parque-yala-589x392.jpg',
        quote: "Our 10-day trip was absolutely magical! From the moment we landed, everything was seamless. Our guide was incredibly knowledgeable, showing us hidden gems we'd never have found. The train ride to Ella and the Yala safari were unforgettable. Highly recommended!",
    },
    {
        name: 'Aisha Khan',
        origin: 'Mumbai, India',
        avatar: 'https://i.tribune.com.pk/media/images/1167127-ayeshacopy-1471790544/1167127-ayeshacopy-1471790544.jpg',
        image: 'https://thatswhatshehad.com/wp-content/uploads/2018/07/chathura-anuradha-subasinghe-40uQmE9Zq8g-unsplash-1024x683.jpg',
        quote: "As a solo traveler, I felt completely safe and well-cared-for. The itinerary was perfectly balanced between culture, nature, and relaxation. Visiting the Temple of the Tooth and exploring the charming streets of Galle Fort were definite highlights for me. Thank you!",
    },
    {
        name: 'The Chen Family',
        origin: 'Singapore',
        avatar: 'https://dam.mediacorp.sg/image/upload/s--essvlBwP--/c_crop,h_809,w_1080,x_0,y_83/c_fill,g_auto,h_622,w_830/f_auto,q_auto/v1/mediacorp/cna/image/2022/01/08/actor_shaun_chen_family_0.jpg?itok=ZM5PkUqC',
        image: 'https://travellersisle.com/wp-content/uploads/2020/03/Crowds-in-Yala-national-park.jpg',
        quote: "We traveled with our two young children, and the team went above and beyond to accommodate us. The kids were thrilled to see so many elephants at the Udawalawe safari. The hotels were family-friendly, and the private van made travel easy. A fantastic family holiday!",
    },
];

export default function Reviews() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const { theme } = useTheme();

    const handlePrev = () => {
        setCurrentIndex((prevIndex) => (prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1));
    };

    const handleNext = () => {
        setCurrentIndex((prevIndex) => (prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1));
    };
    
    const currentTestimonial = testimonials[currentIndex];

    return (
        <div>
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-5 sm:px-10 md:px-12 lg:px-5 space-y-16">
                    <div className="space-y-4 max-w-2xl">
                        <span className={`rounded-lg px-2.5 py-1 text-xs font-semibold tracking-wide transition-all duration-300 ${
                            theme === "dark"
                                ? "bg-blue-900/30 text-blue-300 border border-blue-700/50"
                                : "bg-blue-100 text-blue-800"
                        }`}>
                            Testimonials
                        </span>
                        <h1 className={`text-3xl font-bold transition-colors duration-300 ${
                            theme === "dark" ? "text-gray-100" : "text-gray-900"
                        }`}>
                            Stories From Our Travelers
                        </h1>
                    </div>
                    
                    <div className="grid md:grid-cols-3 lg:grid-cols-2 md:gap-6 relative">
                        <div className="absolute -left-10 md:left-0 inset-y-0 w-3/5 z-0">
                            <img
                                src={currentTestimonial.image}
                                alt="Scenic view from Sri Lanka"
                                width="1800"
                                height="1800"
                                className="w-full h-full object-cover rounded-2xl transition-all duration-500 hover:scale-105"
                            />
                        </div>
                        
                        <div className="flex col-span-1"></div>
                        
                        <div className="w-full col-span-1 overflow-hidden md:col-span-2 lg:col-span-1 relative flex flex-col gap-8 z-[5] py-10 md:py-14">
                            <div className={`h-auto rounded-2xl shadow-lg backdrop-blur-lg border transition-all duration-300 transform hover:scale-105 ${
                                theme === "dark"
                                    ? "shadow-gray-900/40 bg-gray-800/80 border-gray-700 hover:shadow-blue-500/20"
                                    : "shadow-gray-200/40 bg-white/80 border-gray-200 hover:shadow-blue-500/10"
                            }`}>
                                <div className="h-full p-6 sm:p-8 md:p-10">
                                    <div className="flex gap-5 md:gap-6">
                                        <div className="flex min-w-max">
                                            <img
                                                src={currentTestimonial.avatar}
                                                alt="Author Avatar"
                                                width="500"
                                                height="500"
                                                className="w-20 h-20 sm:w-28 sm:h-28 md:w-32 md:h-32 object-cover rounded-2xl transition-all duration-300 hover:scale-105"
                                            />
                                        </div>
                                        
                                        <div className="flex flex-col gap-5">
                                            <div className="flex flex-col">
                                                <span className={`text-xl md:text-2xl font-semibold transition-colors duration-300 ${
                                                    theme === "dark" ? "text-gray-100" : "text-gray-900"
                                                }`}>
                                                    {currentTestimonial.name}
                                                </span>
                                                <span className={`transition-colors duration-300 ${
                                                    theme === "dark" ? "text-gray-400" : "text-gray-600"
                                                }`}>
                                                    {currentTestimonial.origin}
                                                </span>
                                            </div>

                                            <div>
                                                <p className={`line-clamp-5 transition-colors duration-300 ${
                                                    theme === "dark" ? "text-gray-300" : "text-gray-700"
                                                }`}>
                                                    "{currentTestimonial.quote}"
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="flex md:justify-end">
                                <div className={`flex items-center gap-4 w-max p-1.5 rounded-full shadow-lg border transition-all duration-300 ${
                                    theme === "dark"
                                        ? "bg-gray-800 shadow-gray-900/50 border-gray-700"
                                        : "bg-white shadow-gray-200/30 border-gray-200/40"
                                }`}>
                                    <button 
                                        onClick={handlePrev} 
                                        aria-label="prev" 
                                        className={`outline-none transition-all duration-300 p-2 md:p-2.5 rounded-full hover:scale-110 ${
                                            theme === "dark"
                                                ? "text-gray-300 hover:text-blue-400 hover:bg-gray-700"
                                                : "text-gray-700 hover:text-blue-600 hover:bg-blue-100"
                                        }`}
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                                            <path fillRule="evenodd" d="M18 10a.75.75 0 01-.75.75H4.66l2.1 1.95a.75.75 0 11-1.02 1.1l-3.5-3.25a.75.75 0 010-1.1l3.5-3.25a.75.75 0 111.02 1.1l-2.1 1.95h12.59A.75.75 0 0118 10z" clipRule="evenodd" />
                                        </svg>
                                    </button>
                                    
                                    <div className="flex w-max min-w-max items-center">
                                        <div className="flex items-center gap-2">
                                            {testimonials.map((_, index) => (
                                                <button 
                                                    key={index} 
                                                    onClick={() => setCurrentIndex(index)} 
                                                    className={`cursor-pointer h-2 rounded-full transition-all duration-300 border-none ${
                                                        currentIndex === index 
                                                            ? 'w-4 bg-blue-600' 
                                                            : theme === "dark" 
                                                                ? 'w-2 bg-gray-600 hover:bg-gray-500' 
                                                                : 'w-2 bg-gray-400 hover:bg-gray-500'
                                                    }`}
                                                ></button>
                                            ))}
                                        </div>
                                    </div>
                                    
                                    <button 
                                        onClick={handleNext} 
                                        aria-label="next" 
                                        className={`outline-none transition-all duration-300 p-2 md:p-2.5 rounded-full hover:scale-110 ${
                                            theme === "dark"
                                                ? "text-gray-300 hover:text-blue-400 hover:bg-gray-700"
                                                : "text-gray-700 hover:text-blue-600 hover:bg-blue-100"
                                        }`}
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                                            <path fillRule="evenodd" d="M2 10a.75.75 0 01.75-.75h12.59l-2.1-1.95a.75.75 0 111.02-1.1l3.5 3.25a.75.75 0 010 1.1l-3.5 3.25a.75.75 0 11-1.02-1.1l2.1-1.95H2.75A.75.75 0 012 10z" clipRule="evenodd" />
                                        </svg>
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
