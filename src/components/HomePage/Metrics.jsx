'use client'
import { useTheme } from '@/context/ThemeContext';
import { useEffect, useRef, useState } from 'react';

// Custom hook for the count-up animation
const useCountUp = (end, duration = 2000) => {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect(); // Animate only once
                }
            },
            { threshold: 0.1 }
        );

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => {
            if (ref.current) {
                observer.unobserve(ref.current);
            }
        };
    }, []);

    useEffect(() => {
        if (!isVisible) return;

        let start = 0;
        const startTime = Date.now();

        const animateCount = () => {
            const now = Date.now();
            const progress = Math.min((now - startTime) / duration, 1);
            const currentCount = Math.floor(progress * (end - start) + start);
            setCount(currentCount);

            if (progress < 1) {
                requestAnimationFrame(animateCount);
            } else {
                setCount(end); // Ensure it ends on the exact number
            }
        };

        requestAnimationFrame(animateCount);
    }, [end, duration, isVisible]);

    return { count, ref };
};

// Metric component to use the hook
const MetricItem = ({ value, label, suffix = '', icon: Icon, color }) => {
    const { count, ref } = useCountUp(value);
    const { theme } = useTheme();
    
    return (
        <div 
            ref={ref} 
            className={`shadow-lg border p-6 md:p-5 lg:p-6 rounded-lg flex flex-col justify-center gap-3 text-center transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 ${
                theme === "dark"
                    ? "shadow-gray-900/50 border-gray-700 bg-gray-800 hover:shadow-blue-500/20 hover:border-blue-500"
                    : "shadow-gray-200/50 border-gray-200 bg-white hover:shadow-blue-500/20 hover:border-blue-400"
            }`}
        >
            {Icon && (
                <div className={`mx-auto p-3 rounded-full transition-all duration-300 ${
                    theme === "dark" 
                        ? `${color} bg-opacity-20` 
                        : `${color} bg-opacity-10`
                }`}>
                    <Icon className={`w-6 h-6 transition-all duration-300 ${
                        theme === "dark" ? "text-white" : color.replace('bg-', 'text-')
                    }`} />
                </div>
            )}
            
            <span className={`font-bold text-xl sm:text-3xl md:text-4xl transition-colors duration-300 ${
                theme === "dark" ? "text-gray-100" : "text-gray-900"
            }`}>
                {count}{suffix}
            </span>
            
            <span className={`text-sm font-medium transition-colors duration-300 ${
                theme === "dark" ? "text-gray-300" : "text-gray-600"
            }`}>
                {label}
            </span>
        </div>
    );
};

export default function Metrics() {
  const { theme } = useTheme();
  
  return (
    <div>
        <section className="py-10">
            <div className="max-w-7xl mx-auto px-5 sm:px-10 md:px-12 lg:px-5">
                {/* Section Header */}
                <div className="text-center mb-12">
                    <h2 className={`text-2xl md:text-3xl font-bold mb-4 transition-colors duration-300 ${
                        theme === "dark" ? "text-gray-100" : "text-gray-900"
                    }`}>
                        Our Success in Numbers
                    </h2>
                    <p className={`max-w-2xl mx-auto transition-colors duration-300 ${
                        theme === "dark" ? "text-gray-300" : "text-gray-600"
                    }`}>
                        Discover why thousands of travelers choose Serendipity for their Sri Lankan adventures
                    </p>
                </div>
                
                {/* Metrics Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8 md:gap-6">
                    <MetricItem 
                        value={10} 
                        label="Years of Experience" 
                        suffix="+" 
                        color="bg-blue-500"
                    />
                    <MetricItem 
                        value={5000} 
                        label="Happy Travelers" 
                        suffix="+" 
                        color="bg-green-500"
                    />
                    <MetricItem 
                        value={98} 
                        label="5-Star Reviews" 
                        suffix="%" 
                        color="bg-yellow-500"
                    />
                    <MetricItem 
                        value={200} 
                        label="Tours Completed" 
                        suffix="+" 
                        color="bg-purple-500"
                    />
                </div>
            </div>
        </section>
    </div>
  )
}
