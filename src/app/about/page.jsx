"use client";

import { useTheme } from '@/context/ThemeContext';
import Footer from '@/components/Footer';
import { FiAward, FiGlobe, FiHeart, FiMapPin, FiShield, FiUsers } from 'react-icons/fi';

export default function AboutPage() {
    const { theme } = useTheme();

    const stats = [
        { number: "500+", label: "Happy Travelers", icon: FiUsers },
        { number: "50+", label: "Destinations", icon: FiMapPin },
        { number: "15+", label: "Years Experience", icon: FiAward },
        { number: "98%", label: "Satisfaction Rate", icon: FiHeart }
    ];

    const values = [
        {
            icon: FiGlobe,
            title: "Sustainable Tourism",
            description: "We're committed to responsible travel that benefits local communities and preserves Sri Lanka's natural beauty for future generations."
        },
        {
            icon: FiShield,
            title: "Safety First",
            description: "Your safety is our top priority. All our tours are carefully planned with experienced guides and reliable transportation."
        },
        {
            icon: FiHeart,
            title: "Authentic Experiences",
            description: "We believe in creating genuine connections between travelers and local culture, not just sightseeing."
        }
    ];

    const team = [
        {
            name: "Priya Fernando",
            role: "Founder & CEO",
            image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face",
            description: "With over 15 years in tourism, Priya founded Serendipity to share her love for Sri Lanka's hidden gems."
        },
        {
            name: "Rajesh Kumar",
            role: "Head of Operations",
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
            description: "Rajesh ensures every tour runs smoothly, coordinating with local partners and managing logistics."
        },
        {
            name: "Anjali Perera",
            role: "Cultural Guide",
            image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face",
            description: "Anjali brings Sri Lankan history and culture to life with her engaging storytelling and local knowledge."
        }
    ];

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="py-20 mt-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-4xl mx-auto">
                        <h1 className={`text-5xl md:text-6xl font-bold mb-6 transition-colors duration-300 ${
                            theme === "dark" ? "text-gray-100" : "text-gray-900"
                        }`}>
                            About{' '}
                            <span className={`text-transparent bg-clip-text transition-all duration-500 ${
                                theme === "dark" 
                                    ? "bg-gradient-to-tr from-blue-400 to-purple-500" 
                                    : "bg-gradient-to-tr from-pink-600 to-orange-600"
                            }`}>
                                Serendipity
                            </span>
                        </h1>
                        <p className={`text-xl md:text-2xl leading-relaxed transition-colors duration-300 ${
                            theme === "dark" ? "text-gray-300" : "text-gray-600"
                        }`}>
                            We're passionate about creating unforgettable journeys through Sri Lanka's most beautiful and authentic destinations.
                        </p>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {stats.map((stat, index) => (
                            <div key={index} className="text-center">
                                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full mb-4 transition-all duration-300 ${
                                    theme === "dark" 
                                        ? "bg-gradient-to-r from-blue-500 to-purple-600" 
                                        : "bg-gradient-to-r from-pink-500 to-orange-500"
                                }`}>
                                    <stat.icon className="w-8 h-8 text-white" />
                                </div>
                                <div className={`text-3xl md:text-4xl font-bold mb-2 transition-colors duration-300 ${
                                    theme === "dark" ? "text-gray-100" : "text-gray-900"
                                }`}>
                                    {stat.number}
                                </div>
                                <div className={`text-sm md:text-base transition-colors duration-300 ${
                                    theme === "dark" ? "text-gray-400" : "text-gray-600"
                                }`}>
                                    {stat.label}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Our Story Section */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className={`text-4xl md:text-5xl font-bold mb-8 transition-colors duration-300 ${
                                theme === "dark" ? "text-gray-100" : "text-gray-900"
                            }`}>
                                Our Story
                            </h2>
                            <div className={`space-y-6 text-lg leading-relaxed transition-colors duration-300 ${
                                theme === "dark" ? "text-gray-300" : "text-gray-600"
                            }`}>
                                <p>
                                    Founded in 2009, Serendipity Private Tours began as a small family business with a simple mission: to share the authentic beauty of Sri Lanka with the world. What started as personal recommendations to friends has grown into a trusted name in Sri Lankan tourism.
                                </p>
                                <p>
                                    Our name "Serendipity" reflects our belief that the best travel experiences happen when you discover something wonderful by chance. We specialize in creating those magical moments that turn a simple trip into a life-changing journey.
                                </p>
                                <p>
                                    Today, we're proud to be a locally-owned and operated company that works directly with communities across Sri Lanka, ensuring that tourism benefits everyone and preserves the natural and cultural heritage we all love.
                                </p>
                            </div>
                        </div>
                        <div className="relative">
                            <div className={`rounded-3xl overflow-hidden shadow-2xl transition-all duration-300 ${
                                theme === "dark" ? "shadow-gray-900/50" : "shadow-gray-200/50"
                            }`}>
                                <img 
                                    src="https://images.unsplash.com/photo-1548013146-72479768bada?w=600&h=400&fit=crop"
                                    alt="Sri Lankan tea plantation"
                                    className="w-full h-80 object-cover"
                                />
                            </div>
                            <div className={`absolute -bottom-6 -right-6 w-32 h-32 rounded-full overflow-hidden border-4 transition-all duration-300 ${
                                theme === "dark" ? "border-gray-700" : "border-white"
                            }`}>
                                <img 
                                    src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=200&h=200&fit=crop&crop=face"
                                    alt="Team member"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className={`text-4xl md:text-5xl font-bold mb-6 transition-colors duration-300 ${
                            theme === "dark" ? "text-gray-100" : "text-gray-900"
                        }`}>
                            Our Values
                        </h2>
                        <p className={`text-xl transition-colors duration-300 ${
                            theme === "dark" ? "text-gray-300" : "text-gray-600"
                        }`}>
                            The principles that guide everything we do
                        </p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-8">
                        {values.map((value, index) => (
                            <div key={index} className={`p-8 rounded-2xl transition-all duration-300 hover:scale-105 ${
                                theme === "dark" 
                                    ? "bg-gray-800/50 border border-gray-700 hover:bg-gray-800" 
                                    : "bg-white border border-gray-200 hover:bg-gray-50"
                            }`}>
                                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full mb-6 ${
                                    theme === "dark" 
                                        ? "bg-gradient-to-r from-blue-500 to-purple-600" 
                                        : "bg-gradient-to-r from-pink-500 to-orange-500"
                                }`}>
                                    <value.icon className="w-8 h-8 text-white" />
                                </div>
                                <h3 className={`text-2xl font-bold mb-4 transition-colors duration-300 ${
                                    theme === "dark" ? "text-gray-100" : "text-gray-900"
                                }`}>
                                    {value.title}
                                </h3>
                                <p className={`leading-relaxed transition-colors duration-300 ${
                                    theme === "dark" ? "text-gray-300" : "text-gray-600"
                                }`}>
                                    {value.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className={`text-4xl md:text-5xl font-bold mb-6 transition-colors duration-300 ${
                            theme === "dark" ? "text-gray-100" : "text-gray-900"
                        }`}>
                            Meet Our Team
                        </h2>
                        <p className={`text-xl transition-colors duration-300 ${
                            theme === "dark" ? "text-gray-300" : "text-gray-600"
                        }`}>
                            The passionate people behind your perfect Sri Lankan adventure
                        </p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-8">
                        {team.map((member, index) => (
                            <div key={index} className={`text-center p-6 rounded-2xl transition-all duration-300 hover:scale-105 ${
                                theme === "dark" 
                                    ? "bg-gray-800/50 border border-gray-700 hover:bg-gray-800" 
                                    : "bg-white border border-gray-200 hover:bg-gray-50"
                            }`}>
                                <div className="relative mb-6">
                                    <img 
                                        src={member.image}
                                        alt={member.name}
                                        className="w-32 h-32 rounded-full mx-auto object-cover border-4 border-white shadow-lg"
                                    />
                                </div>
                                <h3 className={`text-2xl font-bold mb-2 transition-colors duration-300 ${
                                    theme === "dark" ? "text-gray-100" : "text-gray-900"
                                }`}>
                                    {member.name}
                                </h3>
                                <p className={`text-lg font-medium mb-4 transition-colors duration-300 ${
                                    theme === "dark" ? "text-blue-400" : "text-blue-600"
                                }`}>
                                    {member.role}
                                </p>
                                <p className={`leading-relaxed transition-colors duration-300 ${
                                    theme === "dark" ? "text-gray-300" : "text-gray-600"
                                }`}>
                                    {member.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className={`text-center p-12 rounded-3xl transition-all duration-300 ${
                        theme === "dark" 
                            ? "bg-gradient-to-r from-gray-800 to-gray-900 border border-gray-700" 
                            : "bg-gradient-to-r from-gray-50 to-gray-100 border border-gray-200"
                    }`}>
                        <h2 className={`text-4xl md:text-5xl font-bold mb-6 transition-colors duration-300 ${
                            theme === "dark" ? "text-gray-100" : "text-gray-900"
                        }`}>
                            Ready to Explore Sri Lanka?
                        </h2>
                        <p className={`text-xl mb-8 transition-colors duration-300 ${
                            theme === "dark" ? "text-gray-300" : "text-gray-600"
                        }`}>
                            Let us create your perfect Sri Lankan adventure
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <a 
                                href="/contact" 
                                className={`px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 ease-linear transform hover:scale-105 hover:shadow-lg ${
                                    theme === "dark"
                                        ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:from-blue-600 hover:to-purple-700"
                                        : "bg-gradient-to-r from-pink-500 to-orange-500 text-white hover:from-pink-600 hover:to-orange-600"
                                }`}
                            >
                                Get in Touch
                            </a>
                            <a 
                                href="/tours" 
                                className={`px-8 py-4 rounded-2xl border font-semibold text-lg transition-all duration-300 ease-linear transform hover:scale-105 hover:shadow-lg ${
                                    theme === "dark"
                                        ? "border-gray-600 text-gray-300 bg-gray-800 hover:bg-gray-700 hover:border-gray-500"
                                        : "border-gray-200 text-gray-700 bg-white hover:bg-gray-50 hover:border-gray-300"
                                }`}
                            >
                                View Tours
                            </a>
                        </div>
                    </div>
                </div>
            </section>
            <Footer />
        </div>
    );
}
