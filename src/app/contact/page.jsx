"use client";

import Footer from '@/components/Footer';
import { useTheme } from '@/context/ThemeContext';
import { useState } from 'react';
import { FiCheckCircle, FiClock, FiMail, FiMapPin, FiPhone, FiSend } from 'react-icons/fi';

export default function ContactPage() {
    const { theme } = useTheme();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        tourType: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        
        // Simulate form submission
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        setIsSubmitting(false);
        setIsSubmitted(true);
        
        // Reset form after 3 seconds
        setTimeout(() => {
            setIsSubmitted(false);
            setFormData({
                name: '',
                email: '',
                phone: '',
                subject: '',
                message: '',
                tourType: ''
            });
        }, 3000);
    };

    const contactInfo = [
        {
            icon: FiMapPin,
            title: "Address",
            details: ["123 Galle Road", "Colombo 03, Sri Lanka"],
            color: "from-red-500 to-pink-500"
        },
        {
            icon: FiPhone,
            title: "Phone",
            details: ["+94 11 234 5678", "+94 77 123 4567"],
            color: "from-green-500 to-teal-500"
        },
        {
            icon: FiMail,
            title: "Email",
            details: ["info@serendipitytours.lk", "bookings@serendipitytours.lk"],
            color: "from-blue-500 to-cyan-500"
        },
        {
            icon: FiClock,
            title: "Hours",
            details: ["Mon - Fri: 8:00 AM - 6:00 PM", "Sat - Sun: 9:00 AM - 5:00 PM"],
            color: "from-purple-500 to-indigo-500"
        }
    ];

    const tourTypes = [
        "Cultural Heritage Tours",
        "Wildlife Safari Tours",
        "Beach & Coastal Tours",
        "Tea Plantation Tours",
        "Adventure Tours",
        "Custom Private Tours"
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
                            Get in{' '}
                            <span className={`text-transparent bg-clip-text transition-all duration-500 ${
                                theme === "dark" 
                                    ? "bg-gradient-to-tr from-blue-400 to-purple-500" 
                                    : "bg-gradient-to-tr from-pink-600 to-orange-600"
                            }`}>
                                Touch
                            </span>
                        </h1>
                        <p className={`text-xl md:text-2xl leading-relaxed transition-colors duration-300 ${
                            theme === "dark" ? "text-gray-300" : "text-gray-600"
                        }`}>
                            Ready to plan your perfect Sri Lankan adventure? We'd love to hear from you and help create an unforgettable experience.
                        </p>
                    </div>
                </div>
            </section>

            {/* Contact Info Cards */}
            <section className="py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {contactInfo.map((info, index) => (
                            <div key={index} className={`p-6 rounded-2xl transition-all duration-300 hover:scale-105 ${
                                theme === "dark" 
                                    ? "bg-gray-800/50 border border-gray-700 hover:bg-gray-800" 
                                    : "bg-white border border-gray-200 hover:bg-gray-50"
                            }`}>
                                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full mb-4 bg-gradient-to-r ${info.color}`}>
                                    <info.icon className="w-6 h-6 text-white" />
                                </div>
                                <h3 className={`text-lg font-semibold mb-3 transition-colors duration-300 ${
                                    theme === "dark" ? "text-gray-100" : "text-gray-900"
                                }`}>
                                    {info.title}
                                </h3>
                                <div className={`space-y-1 transition-colors duration-300 ${
                                    theme === "dark" ? "text-gray-300" : "text-gray-600"
                                }`}>
                                    {info.details.map((detail, idx) => (
                                        <p key={idx} className="text-sm">{detail}</p>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact Form and Map Section */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-12">
                        {/* Contact Form */}
                        <div>
                            <h2 className={`text-3xl md:text-4xl font-bold mb-8 transition-colors duration-300 ${
                                theme === "dark" ? "text-gray-100" : "text-gray-900"
                            }`}>
                                Send us a Message
                            </h2>
                            
                            {isSubmitted ? (
                                <div className={`p-8 rounded-2xl text-center transition-all duration-300 ${
                                    theme === "dark" 
                                        ? "bg-green-900/20 border border-green-700" 
                                        : "bg-green-50 border border-green-200"
                                }`}>
                                    <FiCheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                                    <h3 className={`text-2xl font-bold mb-2 transition-colors duration-300 ${
                                        theme === "dark" ? "text-gray-100" : "text-gray-900"
                                    }`}>
                                        Message Sent!
                                    </h3>
                                    <p className={`transition-colors duration-300 ${
                                        theme === "dark" ? "text-gray-300" : "text-gray-600"
                                    }`}>
                                        Thank you for your message. We'll get back to you within 24 hours.
                                    </p>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div>
                                            <label className={`block text-sm font-medium mb-2 transition-colors duration-300 ${
                                                theme === "dark" ? "text-gray-300" : "text-gray-700"
                                            }`}>
                                                Full Name *
                                            </label>
                                            <input
                                                type="text"
                                                name="name"
                                                value={formData.name}
                                                onChange={handleInputChange}
                                                required
                                                className={`w-full px-4 py-3 rounded-xl border transition-all duration-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                                                    theme === "dark"
                                                        ? "bg-gray-800 border-gray-600 text-gray-100 placeholder-gray-400"
                                                        : "bg-white border-gray-300 text-gray-900 placeholder-gray-500"
                                                }`}
                                                placeholder="Your full name"
                                            />
                                        </div>
                                        <div>
                                            <label className={`block text-sm font-medium mb-2 transition-colors duration-300 ${
                                                theme === "dark" ? "text-gray-300" : "text-gray-700"
                                            }`}>
                                                Email Address *
                                            </label>
                                            <input
                                                type="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleInputChange}
                                                required
                                                className={`w-full px-4 py-3 rounded-xl border transition-all duration-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                                                    theme === "dark"
                                                        ? "bg-gray-800 border-gray-600 text-gray-100 placeholder-gray-400"
                                                        : "bg-white border-gray-300 text-gray-900 placeholder-gray-500"
                                                }`}
                                                placeholder="your.email@example.com"
                                            />
                                        </div>
                                    </div>

                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div>
                                            <label className={`block text-sm font-medium mb-2 transition-colors duration-300 ${
                                                theme === "dark" ? "text-gray-300" : "text-gray-700"
                                            }`}>
                                                Phone Number
                                            </label>
                                            <input
                                                type="tel"
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleInputChange}
                                                className={`w-full px-4 py-3 rounded-xl border transition-all duration-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                                                    theme === "dark"
                                                        ? "bg-gray-800 border-gray-600 text-gray-100 placeholder-gray-400"
                                                        : "bg-white border-gray-300 text-gray-900 placeholder-gray-500"
                                                }`}
                                                placeholder="+94 XX XXX XXXX"
                                            />
                                        </div>
                                        <div>
                                            <label className={`block text-sm font-medium mb-2 transition-colors duration-300 ${
                                                theme === "dark" ? "text-gray-300" : "text-gray-700"
                                            }`}>
                                                Tour Type
                                            </label>
                                            <select
                                                name="tourType"
                                                value={formData.tourType}
                                                onChange={handleInputChange}
                                                className={`w-full px-4 py-3 rounded-xl border transition-all duration-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                                                    theme === "dark"
                                                        ? "bg-gray-800 border-gray-600 text-gray-100"
                                                        : "bg-white border-gray-300 text-gray-900"
                                                }`}
                                            >
                                                <option value="">Select a tour type</option>
                                                {tourTypes.map((type, index) => (
                                                    <option key={index} value={type}>{type}</option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>

                                    <div>
                                        <label className={`block text-sm font-medium mb-2 transition-colors duration-300 ${
                                            theme === "dark" ? "text-gray-300" : "text-gray-700"
                                        }`}>
                                            Subject *
                                        </label>
                                        <input
                                            type="text"
                                            name="subject"
                                            value={formData.subject}
                                            onChange={handleInputChange}
                                            required
                                            className={`w-full px-4 py-3 rounded-xl border transition-all duration-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                                                theme === "dark"
                                                    ? "bg-gray-800 border-gray-600 text-gray-100 placeholder-gray-400"
                                                    : "bg-white border-gray-300 text-gray-900 placeholder-gray-500"
                                            }`}
                                            placeholder="What's this about?"
                                        />
                                    </div>

                                    <div>
                                        <label className={`block text-sm font-medium mb-2 transition-colors duration-300 ${
                                            theme === "dark" ? "text-gray-300" : "text-gray-700"
                                        }`}>
                                            Message *
                                        </label>
                                        <textarea
                                            name="message"
                                            value={formData.message}
                                            onChange={handleInputChange}
                                            required
                                            rows={6}
                                            className={`w-full px-4 py-3 rounded-xl border transition-all duration-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none ${
                                                theme === "dark"
                                                    ? "bg-gray-800 border-gray-600 text-gray-100 placeholder-gray-400"
                                                    : "bg-white border-gray-300 text-gray-900 placeholder-gray-500"
                                            }`}
                                            placeholder="Tell us about your dream Sri Lankan adventure..."
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className={`w-full py-4 px-8 rounded-xl font-semibold text-lg transition-all duration-300 ease-linear transform hover:scale-105 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none ${
                                            theme === "dark"
                                                ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:from-blue-600 hover:to-purple-700"
                                                : "bg-gradient-to-r from-pink-500 to-orange-500 text-white hover:from-pink-600 hover:to-orange-600"
                                        }`}
                                    >
                                        {isSubmitting ? (
                                            <div className="flex items-center justify-center">
                                                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white mr-2"></div>
                                                Sending...
                                            </div>
                                        ) : (
                                            <div className="flex items-center justify-center">
                                                <FiSend className="w-5 h-5 mr-2" />
                                                Send Message
                                            </div>
                                        )}
                                    </button>
                                </form>
                            )}
                        </div>

                        {/* Map and Additional Info */}
                        <div>
                            <h2 className={`text-3xl md:text-4xl font-bold mb-8 transition-colors duration-300 ${
                                theme === "dark" ? "text-gray-100" : "text-gray-900"
                            }`}>
                                Visit Our Office
                            </h2>
                            
                            {/* Map Placeholder */}
                            <div className={`mb-8 rounded-2xl overflow-hidden shadow-lg transition-all duration-300 ${
                                theme === "dark" ? "shadow-gray-900/50" : "shadow-gray-200/50"
                            }`}>
                                <div className={`w-full h-64 flex items-center justify-center ${
                                    theme === "dark" ? "bg-gray-800" : "bg-gray-100"
                                }`}>
                                    <div className="text-center">
                                        <FiMapPin className={`w-12 h-12 mx-auto mb-4 ${
                                            theme === "dark" ? "text-gray-600" : "text-gray-400"
                                        }`} />
                                        <p className={`text-lg font-medium transition-colors duration-300 ${
                                            theme === "dark" ? "text-gray-400" : "text-gray-500"
                                        }`}>
                                            Interactive Map
                                        </p>
                                        <p className={`text-sm transition-colors duration-300 ${
                                            theme === "dark" ? "text-gray-500" : "text-gray-400"
                                        }`}>
                                            Colombo 03, Sri Lanka
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Quick Contact Info */}
                            <div className={`p-6 rounded-2xl transition-all duration-300 ${
                                theme === "dark" 
                                    ? "bg-gray-800/50 border border-gray-700" 
                                    : "bg-gray-50 border border-gray-200"
                            }`}>
                                <h3 className={`text-xl font-bold mb-4 transition-colors duration-300 ${
                                    theme === "dark" ? "text-gray-100" : "text-gray-900"
                                }`}>
                                    Quick Contact
                                </h3>
                                <div className="space-y-3">
                                    <div className="flex items-center">
                                        <FiPhone className={`w-5 h-5 mr-3 ${
                                            theme === "dark" ? "text-blue-400" : "text-blue-600"
                                        }`} />
                                        <span className={`transition-colors duration-300 ${
                                            theme === "dark" ? "text-gray-300" : "text-gray-600"
                                        }`}>
                                            +94 11 234 5678
                                        </span>
                                    </div>
                                    <div className="flex items-center">
                                        <FiMail className={`w-5 h-5 mr-3 ${
                                            theme === "dark" ? "text-blue-400" : "text-blue-600"
                                        }`} />
                                        <span className={`transition-colors duration-300 ${
                                            theme === "dark" ? "text-gray-300" : "text-gray-600"
                                        }`}>
                                            info@serendipitytours.lk
                                        </span>
                                    </div>
                                    <div className="flex items-start">
                                        <FiClock className={`w-5 h-5 mr-3 mt-1 ${
                                            theme === "dark" ? "text-blue-400" : "text-blue-600"
                                        }`} />
                                        <div className={`transition-colors duration-300 ${
                                            theme === "dark" ? "text-gray-300" : "text-gray-600"
                                        }`}>
                                            <p>Mon - Fri: 8:00 AM - 6:00 PM</p>
                                            <p>Sat - Sun: 9:00 AM - 5:00 PM</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="py-20">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className={`text-4xl md:text-5xl font-bold mb-6 transition-colors duration-300 ${
                            theme === "dark" ? "text-gray-100" : "text-gray-900"
                        }`}>
                            Frequently Asked Questions
                        </h2>
                        <p className={`text-xl transition-colors duration-300 ${
                            theme === "dark" ? "text-gray-300" : "text-gray-600"
                        }`}>
                            Quick answers to common questions
                        </p>
                    </div>
                    
                    <div className="space-y-6">
                        {[
                            {
                                question: "How far in advance should I book?",
                                answer: "We recommend booking at least 2-4 weeks in advance, especially during peak season (December to March). For custom tours, we suggest 6-8 weeks to ensure availability."
                            },
                            {
                                question: "Do you provide airport transfers?",
                                answer: "Yes! We provide complimentary airport transfers for all our tour packages. Just let us know your flight details when booking."
                            },
                            {
                                question: "What's included in the tour price?",
                                answer: "All our tours include transportation, professional guide, entrance fees, and accommodation (for multi-day tours). Meals and personal expenses are typically not included unless specified."
                            },
                            {
                                question: "Can I customize my tour?",
                                answer: "Absolutely! We specialize in custom private tours. Tell us your interests, and we'll create a personalized itinerary just for you."
                            }
                        ].map((faq, index) => (
                            <div key={index} className={`p-6 rounded-2xl transition-all duration-300 ${
                                theme === "dark" 
                                    ? "bg-gray-800/50 border border-gray-700" 
                                    : "bg-white border border-gray-200"
                            }`}>
                                <h3 className={`text-lg font-semibold mb-3 transition-colors duration-300 ${
                                    theme === "dark" ? "text-gray-100" : "text-gray-900"
                                }`}>
                                    {faq.question}
                                </h3>
                                <p className={`leading-relaxed transition-colors duration-300 ${
                                    theme === "dark" ? "text-gray-300" : "text-gray-600"
                                }`}>
                                    {faq.answer}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            <Footer />
        </div>
    );
}
