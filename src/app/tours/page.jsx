"use client";

import Footer from '@/components/Footer';
import { useTheme } from '@/context/ThemeContext';
import { useState } from 'react';
import { FiClock, FiEye, FiFilter, FiHeart, FiMapPin, FiSearch, FiStar, FiUsers } from 'react-icons/fi';

export default function ToursPage() {
    const { theme } = useTheme();
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [selectedDuration, setSelectedDuration] = useState('all');
    const [favorites, setFavorites] = useState(new Set());
    const [viewMode, setViewMode] = useState('grid'); // grid or list

    const categories = [
        { id: 'all', name: 'All Tours', count: 12 },
        { id: 'cultural', name: 'Cultural Heritage', count: 4 },
        { id: 'wildlife', name: 'Wildlife Safari', count: 3 },
        { id: 'beach', name: 'Beach & Coastal', count: 2 },
        { id: 'adventure', name: 'Adventure', count: 2 },
        { id: 'tea', name: 'Tea Plantation', count: 1 }
    ];

    const durations = [
        { id: 'all', name: 'Any Duration' },
        { id: 'half-day', name: 'Half Day' },
        { id: 'full-day', name: 'Full Day' },
        { id: '2-3-days', name: '2-3 Days' },
        { id: 'week', name: '1 Week+' }
    ];

    const tours = [
        {
            id: 1,
            title: "Ancient Cities & Temples",
            category: "cultural",
            duration: "full-day",
            price: 120,
            rating: 4.9,
            reviews: 156,
            image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop",
            location: "Anuradhapura, Polonnaruwa",
            description: "Explore the ancient capitals of Sri Lanka, including UNESCO World Heritage sites with rich Buddhist history.",
            highlights: ["UNESCO Sites", "Ancient Temples", "Historical Ruins", "Professional Guide"],
            difficulty: "Easy",
            groupSize: "2-12 people"
        },
        {
            id: 2,
            title: "Yala National Park Safari",
            category: "wildlife",
            duration: "full-day",
            price: 95,
            rating: 4.8,
            reviews: 203,
            image: "https://images.unsplash.com/photo-1548013146-72479768bada?w=600&h=400&fit=crop",
            location: "Yala National Park",
            description: "Spot leopards, elephants, and diverse wildlife in one of Sri Lanka's most famous national parks.",
            highlights: ["Leopard Spotting", "Elephant Herds", "Bird Watching", "Professional Safari Guide"],
            difficulty: "Easy",
            groupSize: "2-8 people"
        },
        {
            id: 3,
            title: "Ella & Nine Arch Bridge",
            category: "adventure",
            duration: "2-3-days",
            price: 180,
            rating: 4.9,
            reviews: 189,
            image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop",
            location: "Ella, Hill Country",
            description: "Hike through tea plantations, visit the iconic Nine Arch Bridge, and enjoy stunning mountain views.",
            highlights: ["Tea Plantations", "Hiking Trails", "Mountain Views", "Local Culture"],
            difficulty: "Moderate",
            groupSize: "2-10 people"
        },
        {
            id: 4,
            title: "Galle Fort & Southern Beaches",
            category: "beach",
            duration: "2-3-days",
            price: 150,
            rating: 4.7,
            reviews: 134,
            image: "https://images.unsplash.com/photo-1548013146-72479768bada?w=600&h=400&fit=crop",
            location: "Galle, Unawatuna, Mirissa",
            description: "Discover colonial architecture in Galle Fort and relax on pristine southern beaches.",
            highlights: ["Colonial Architecture", "Beach Relaxation", "Whale Watching", "Local Cuisine"],
            difficulty: "Easy",
            groupSize: "2-12 people"
        },
        {
            id: 5,
            title: "Sigiriya Rock Fortress",
            category: "cultural",
            duration: "full-day",
            price: 85,
            rating: 4.8,
            reviews: 267,
            image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop",
            location: "Sigiriya, Central Province",
            description: "Climb the ancient rock fortress and marvel at the frescoes and palace ruins.",
            highlights: ["Rock Fortress", "Ancient Frescoes", "Panoramic Views", "Historical Significance"],
            difficulty: "Moderate",
            groupSize: "2-15 people"
        },
        {
            id: 6,
            title: "Tea Plantation Experience",
            category: "tea",
            duration: "half-day",
            price: 65,
            rating: 4.6,
            reviews: 98,
            image: "https://images.unsplash.com/photo-1548013146-72479768bada?w=600&h=400&fit=crop",
            location: "Nuwara Eliya, Hill Country",
            description: "Learn about tea production, pick tea leaves, and enjoy a traditional tea tasting session.",
            highlights: ["Tea Picking", "Factory Tour", "Tea Tasting", "Local Guide"],
            difficulty: "Easy",
            groupSize: "2-8 people"
        },
        {
            id: 7,
            title: "Whale Watching Adventure",
            category: "wildlife",
            duration: "full-day",
            price: 110,
            rating: 4.5,
            reviews: 89,
            image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop",
            location: "Mirissa, Southern Coast",
            description: "Spot blue whales, sperm whales, and dolphins in their natural habitat off the southern coast.",
            highlights: ["Blue Whales", "Dolphin Spotting", "Marine Life", "Expert Guide"],
            difficulty: "Easy",
            groupSize: "2-20 people"
        },
        {
            id: 8,
            title: "Adam's Peak Sunrise Trek",
            category: "adventure",
            duration: "2-3-days",
            price: 200,
            rating: 4.9,
            reviews: 145,
            image: "https://images.unsplash.com/photo-1548013146-72479768bada?w=600&h=400&fit=crop",
            location: "Adam's Peak, Central Province",
            description: "Trek to the sacred summit for a breathtaking sunrise view over the island.",
            highlights: ["Sunrise Views", "Sacred Site", "Challenging Trek", "Spiritual Experience"],
            difficulty: "Hard",
            groupSize: "2-8 people"
        },
        {
            id: 9,
            title: "Kandy Cultural Triangle",
            category: "cultural",
            duration: "full-day",
            price: 90,
            rating: 4.7,
            reviews: 178,
            image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop",
            location: "Kandy, Central Province",
            description: "Visit the Temple of the Tooth Relic, Royal Botanical Gardens, and traditional dance show.",
            highlights: ["Temple of Tooth", "Botanical Gardens", "Cultural Dance", "Royal Palace"],
            difficulty: "Easy",
            groupSize: "2-15 people"
        },
        {
            id: 10,
            title: "Bentota Water Sports",
            category: "beach",
            duration: "half-day",
            price: 75,
            rating: 4.4,
            reviews: 67,
            image: "https://images.unsplash.com/photo-1548013146-72479768bada?w=600&h=400&fit=crop",
            location: "Bentota, Western Coast",
            description: "Enjoy water sports including jet skiing, banana boat rides, and river safari.",
            highlights: ["Jet Skiing", "Banana Boat", "River Safari", "Water Sports"],
            difficulty: "Easy",
            groupSize: "2-12 people"
        },
        {
            id: 11,
            title: "Udawalawe Elephant Safari",
            category: "wildlife",
            duration: "full-day",
            price: 88,
            rating: 4.6,
            reviews: 112,
            image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop",
            location: "Udawalawe National Park",
            description: "Observe elephants in their natural habitat and visit the Elephant Transit Home.",
            highlights: ["Elephant Herds", "Transit Home", "Bird Species", "Safari Experience"],
            difficulty: "Easy",
            groupSize: "2-8 people"
        },
        {
            id: 12,
            title: "Colombo City Tour",
            category: "cultural",
            duration: "half-day",
            price: 55,
            rating: 4.3,
            reviews: 89,
            image: "https://images.unsplash.com/photo-1548013146-72479768bada?w=600&h=400&fit=crop",
            location: "Colombo, Western Province",
            description: "Explore the vibrant capital city with its mix of colonial and modern architecture.",
            highlights: ["Colonial Buildings", "Modern Architecture", "Local Markets", "City Life"],
            difficulty: "Easy",
            groupSize: "2-20 people"
        }
    ];

    const filteredTours = tours.filter(tour => {
        const matchesSearch = tour.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            tour.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            tour.location.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategory === 'all' || tour.category === selectedCategory;
        const matchesDuration = selectedDuration === 'all' || tour.duration === selectedDuration;
        
        return matchesSearch && matchesCategory && matchesDuration;
    });

    const toggleFavorite = (tourId) => {
        const newFavorites = new Set(favorites);
        if (newFavorites.has(tourId)) {
            newFavorites.delete(tourId);
        } else {
            newFavorites.add(tourId);
        }
        setFavorites(newFavorites);
    };

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="py-20 mt-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-4xl mx-auto">
                        <h1 className={`text-5xl md:text-6xl font-bold mb-6 transition-colors duration-300 ${
                            theme === "dark" ? "text-gray-100" : "text-gray-900"
                        }`}>
                            Tour{' '}
                            <span className={`text-transparent bg-clip-text transition-all duration-500 ${
                                theme === "dark" 
                                    ? "bg-gradient-to-tr from-blue-400 to-purple-500" 
                                    : "bg-gradient-to-tr from-pink-600 to-orange-600"
                            }`}>
                                Gallery
                            </span>
                        </h1>
                        <p className={`text-xl md:text-2xl leading-relaxed transition-colors duration-300 ${
                            theme === "dark" ? "text-gray-300" : "text-gray-600"
                        }`}>
                            Discover our carefully curated collection of Sri Lankan adventures. From ancient temples to pristine beaches, find your perfect journey.
                        </p>
                    </div>
                </div>
            </section>

            {/* Filters and Search */}
            <section className="py-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className={`p-6 rounded-2xl transition-all duration-300 ${
                        theme === "dark" 
                            ? "bg-gray-800/50 border border-gray-700" 
                            : "bg-white border border-gray-200"
                    }`}>
                        <div className="flex flex-col lg:flex-row gap-6">
                            {/* Search Bar */}
                            <div className="flex-1">
                                <div className="relative">
                                    <FiSearch className={`absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 transition-colors duration-300 ${
                                        theme === "dark" ? "text-gray-400" : "text-gray-500"
                                    }`} />
                                    <input
                                        type="text"
                                        placeholder="Search tours, locations, or activities..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        className={`w-full pl-12 pr-4 py-3 rounded-xl border transition-all duration-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                                            theme === "dark"
                                                ? "bg-gray-800 border-gray-600 text-gray-100 placeholder-gray-400"
                                                : "bg-white border-gray-300 text-gray-900 placeholder-gray-500"
                                        }`}
                                    />
                                </div>
                            </div>

                            {/* Category Filter */}
                            <div className="lg:w-64">
                                <select
                                    value={selectedCategory}
                                    onChange={(e) => setSelectedCategory(e.target.value)}
                                    className={`w-full px-4 py-3 rounded-xl border transition-all duration-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                                        theme === "dark"
                                            ? "bg-gray-800 border-gray-600 text-gray-100"
                                            : "bg-white border-gray-300 text-gray-900"
                                    }`}
                                >
                                    {categories.map(category => (
                                        <option key={category.id} value={category.id}>
                                            {category.name} ({category.count})
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Duration Filter */}
                            <div className="lg:w-48">
                                <select
                                    value={selectedDuration}
                                    onChange={(e) => setSelectedDuration(e.target.value)}
                                    className={`w-full px-4 py-3 rounded-xl border transition-all duration-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                                        theme === "dark"
                                            ? "bg-gray-800 border-gray-600 text-gray-100"
                                            : "bg-white border-gray-300 text-gray-900"
                                    }`}
                                >
                                    {durations.map(duration => (
                                        <option key={duration.id} value={duration.id}>
                                            {duration.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* View Mode Toggle */}
                            <div className="flex">
                                <button
                                    onClick={() => setViewMode('grid')}
                                    className={`px-4 py-3 rounded-l-xl border transition-all duration-300 ${
                                        viewMode === 'grid'
                                            ? theme === "dark"
                                                ? "bg-blue-600 border-blue-600 text-white"
                                                : "bg-blue-600 border-blue-600 text-white"
                                            : theme === "dark"
                                                ? "bg-gray-800 border-gray-600 text-gray-300 hover:bg-gray-700"
                                                : "bg-white border-gray-300 text-gray-700 hover:bg-gray-50"
                                    }`}
                                >
                                    <FiFilter className="w-5 h-5" />
                                </button>
                                <button
                                    onClick={() => setViewMode('list')}
                                    className={`px-4 py-3 rounded-r-xl border-l-0 border transition-all duration-300 ${
                                        viewMode === 'list'
                                            ? theme === "dark"
                                                ? "bg-blue-600 border-blue-600 text-white"
                                                : "bg-blue-600 border-blue-600 text-white"
                                            : theme === "dark"
                                                ? "bg-gray-800 border-gray-600 text-gray-300 hover:bg-gray-700"
                                                : "bg-white border-gray-300 text-gray-700 hover:bg-gray-50"
                                    }`}
                                >
                                    <FiEye className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Tours Grid */}
            <section className="py-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center mb-8">
                        <h2 className={`text-2xl font-bold transition-colors duration-300 ${
                            theme === "dark" ? "text-gray-100" : "text-gray-900"
                        }`}>
                            {filteredTours.length} Tours Found
                        </h2>
                        <div className={`text-sm transition-colors duration-300 ${
                            theme === "dark" ? "text-gray-400" : "text-gray-600"
                        }`}>
                            Showing {filteredTours.length} of {tours.length} tours
                        </div>
                    </div>

                    {viewMode === 'grid' ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {filteredTours.map(tour => (
                                <div key={tour.id} className={`group relative overflow-hidden rounded-2xl transition-all duration-300 hover:scale-105 hover:shadow-2xl ${
                                    theme === "dark" 
                                        ? "bg-gray-800/50 border border-gray-700 hover:bg-gray-800" 
                                        : "bg-white border border-gray-200 hover:bg-gray-50"
                                }`}>
                                    {/* Image */}
                                    <div className="relative h-64 overflow-hidden">
                                        <img 
                                            src={tour.image} 
                                            alt={tour.title}
                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                                        
                                        {/* Favorite Button */}
                                        <button
                                            onClick={() => toggleFavorite(tour.id)}
                                            className={`absolute top-4 right-4 p-2 rounded-full transition-all duration-300 hover:scale-110 ${
                                                favorites.has(tour.id)
                                                    ? "bg-red-500 text-white"
                                                    : theme === "dark"
                                                        ? "bg-gray-800/80 text-gray-300 hover:bg-red-500 hover:text-white"
                                                        : "bg-white/80 text-gray-600 hover:bg-red-500 hover:text-white"
                                            }`}
                                        >
                                            <FiHeart className={`w-5 h-5 ${favorites.has(tour.id) ? 'fill-current' : ''}`} />
                                        </button>

                                        {/* Category Badge */}
                                        <div className="absolute top-4 left-4">
                                            <span className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide ${
                                                theme === "dark"
                                                    ? "bg-blue-600 text-white"
                                                    : "bg-blue-100 text-blue-800"
                                            }`}>
                                                {categories.find(cat => cat.id === tour.category)?.name}
                                            </span>
                                        </div>

                                        {/* Price */}
                                        <div className="absolute bottom-4 right-4">
                                            <div className={`px-4 py-2 rounded-xl font-bold text-lg ${
                                                theme === "dark"
                                                    ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white"
                                                    : "bg-gradient-to-r from-pink-500 to-orange-500 text-white"
                                            }`}>
                                                ${tour.price}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div className="p-6">
                                        <div className="flex items-start justify-between mb-3">
                                            <h3 className={`text-xl font-bold transition-colors duration-300 ${
                                                theme === "dark" ? "text-gray-100" : "text-gray-900"
                                            }`}>
                                                {tour.title}
                                            </h3>
                                        </div>

                                        <div className="flex items-center mb-3">
                                            <FiMapPin className={`w-4 h-4 mr-2 ${
                                                theme === "dark" ? "text-gray-400" : "text-gray-500"
                                            }`} />
                                            <span className={`text-sm transition-colors duration-300 ${
                                                theme === "dark" ? "text-gray-400" : "text-gray-500"
                                            }`}>
                                                {tour.location}
                                            </span>
                                        </div>

                                        <p className={`text-sm leading-relaxed mb-4 transition-colors duration-300 ${
                                            theme === "dark" ? "text-gray-300" : "text-gray-600"
                                        }`}>
                                            {tour.description}
                                        </p>

                                        <div className="flex items-center justify-between mb-4">
                                            <div className="flex items-center">
                                                <div className="flex items-center">
                                                    {[...Array(5)].map((_, i) => (
                                                        <FiStar 
                                                            key={i} 
                                                            className={`w-4 h-4 ${
                                                                i < Math.floor(tour.rating)
                                                                    ? "text-yellow-400 fill-current"
                                                                    : theme === "dark" 
                                                                        ? "text-gray-600" 
                                                                        : "text-gray-300"
                                                            }`} 
                                                        />
                                                    ))}
                                                </div>
                                                <span className={`ml-2 text-sm font-medium transition-colors duration-300 ${
                                                    theme === "dark" ? "text-gray-300" : "text-gray-700"
                                                }`}>
                                                    {tour.rating} ({tour.reviews})
                                                </span>
                                            </div>
                                            <div className={`px-2 py-1 rounded text-xs font-medium ${
                                                tour.difficulty === 'Easy' 
                                                    ? theme === "dark" 
                                                        ? "bg-green-900/30 text-green-400" 
                                                        : "bg-green-100 text-green-800"
                                                    : tour.difficulty === 'Moderate'
                                                        ? theme === "dark"
                                                            ? "bg-yellow-900/30 text-yellow-400"
                                                            : "bg-yellow-100 text-yellow-800"
                                                        : theme === "dark"
                                                            ? "bg-red-900/30 text-red-400"
                                                            : "bg-red-100 text-red-800"
                                            }`}>
                                                {tour.difficulty}
                                            </div>
                                        </div>

                                        <div className="flex items-center justify-between text-sm">
                                            <div className="flex items-center">
                                                <FiClock className={`w-4 h-4 mr-1 ${
                                                    theme === "dark" ? "text-gray-400" : "text-gray-500"
                                                }`} />
                                                <span className={`transition-colors duration-300 ${
                                                    theme === "dark" ? "text-gray-400" : "text-gray-500"
                                                }`}>
                                                    {durations.find(d => d.id === tour.duration)?.name}
                                                </span>
                                            </div>
                                            <div className="flex items-center">
                                                <FiUsers className={`w-4 h-4 mr-1 ${
                                                    theme === "dark" ? "text-gray-400" : "text-gray-500"
                                                }`} />
                                                <span className={`transition-colors duration-300 ${
                                                    theme === "dark" ? "text-gray-400" : "text-gray-500"
                                                }`}>
                                                    {tour.groupSize}
                                                </span>
                                            </div>
                                        </div>

                                        <button className={`w-full mt-6 py-3 px-4 rounded-xl font-semibold transition-all duration-300 ease-linear transform hover:scale-105 hover:shadow-lg ${
                                            theme === "dark"
                                                ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:from-blue-600 hover:to-purple-700"
                                                : "bg-gradient-to-r from-pink-500 to-orange-500 text-white hover:from-pink-600 hover:to-orange-600"
                                        }`}>
                                            Book Now
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="space-y-6">
                            {filteredTours.map(tour => (
                                <div key={tour.id} className={`group flex rounded-2xl overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl ${
                                    theme === "dark" 
                                        ? "bg-gray-800/50 border border-gray-700 hover:bg-gray-800" 
                                        : "bg-white border border-gray-200 hover:bg-gray-50"
                                }`}>
                                    {/* Image */}
                                    <div className="relative w-80 h-64 flex-shrink-0 overflow-hidden">
                                        <img 
                                            src={tour.image} 
                                            alt={tour.title}
                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                                        
                                        {/* Favorite Button */}
                                        <button
                                            onClick={() => toggleFavorite(tour.id)}
                                            className={`absolute top-4 right-4 p-2 rounded-full transition-all duration-300 hover:scale-110 ${
                                                favorites.has(tour.id)
                                                    ? "bg-red-500 text-white"
                                                    : theme === "dark"
                                                        ? "bg-gray-800/80 text-gray-300 hover:bg-red-500 hover:text-white"
                                                        : "bg-white/80 text-gray-600 hover:bg-red-500 hover:text-white"
                                            }`}
                                        >
                                            <FiHeart className={`w-5 h-5 ${favorites.has(tour.id) ? 'fill-current' : ''}`} />
                                        </button>

                                        {/* Price */}
                                        <div className="absolute bottom-4 right-4">
                                            <div className={`px-3 py-1 rounded-lg font-bold ${
                                                theme === "dark"
                                                    ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white"
                                                    : "bg-gradient-to-r from-pink-500 to-orange-500 text-white"
                                            }`}>
                                                ${tour.price}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div className="flex-1 p-6">
                                        <div className="flex items-start justify-between mb-4">
                                            <div>
                                                <h3 className={`text-2xl font-bold mb-2 transition-colors duration-300 ${
                                                    theme === "dark" ? "text-gray-100" : "text-gray-900"
                                                }`}>
                                                    {tour.title}
                                                </h3>
                                                <div className="flex items-center mb-3">
                                                    <FiMapPin className={`w-4 h-4 mr-2 ${
                                                        theme === "dark" ? "text-gray-400" : "text-gray-500"
                                                    }`} />
                                                    <span className={`text-sm transition-colors duration-300 ${
                                                        theme === "dark" ? "text-gray-400" : "text-gray-500"
                                                    }`}>
                                                        {tour.location}
                                                    </span>
                                                </div>
                                            </div>
                                            <div className="flex items-center space-x-4">
                                                <div className="flex items-center">
                                                    {[...Array(5)].map((_, i) => (
                                                        <FiStar 
                                                            key={i} 
                                                            className={`w-4 h-4 ${
                                                                i < Math.floor(tour.rating)
                                                                    ? "text-yellow-400 fill-current"
                                                                    : theme === "dark" 
                                                                        ? "text-gray-600" 
                                                                        : "text-gray-300"
                                                            }`} 
                                                        />
                                                    ))}
                                                </div>
                                                <span className={`text-sm font-medium transition-colors duration-300 ${
                                                    theme === "dark" ? "text-gray-300" : "text-gray-700"
                                                }`}>
                                                    {tour.rating} ({tour.reviews})
                                                </span>
                                            </div>
                                        </div>

                                        <p className={`text-base leading-relaxed mb-4 transition-colors duration-300 ${
                                            theme === "dark" ? "text-gray-300" : "text-gray-600"
                                        }`}>
                                            {tour.description}
                                        </p>

                                        <div className="flex items-center justify-between mb-6">
                                            <div className="flex items-center space-x-6">
                                                <div className="flex items-center">
                                                    <FiClock className={`w-4 h-4 mr-2 ${
                                                        theme === "dark" ? "text-gray-400" : "text-gray-500"
                                                    }`} />
                                                    <span className={`text-sm transition-colors duration-300 ${
                                                        theme === "dark" ? "text-gray-400" : "text-gray-500"
                                                    }`}>
                                                        {durations.find(d => d.id === tour.duration)?.name}
                                                    </span>
                                                </div>
                                                <div className="flex items-center">
                                                    <FiUsers className={`w-4 h-4 mr-2 ${
                                                        theme === "dark" ? "text-gray-400" : "text-gray-500"
                                                    }`} />
                                                    <span className={`text-sm transition-colors duration-300 ${
                                                        theme === "dark" ? "text-gray-400" : "text-gray-500"
                                                    }`}>
                                                        {tour.groupSize}
                                                    </span>
                                                </div>
                                                <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                                                    tour.difficulty === 'Easy' 
                                                        ? theme === "dark" 
                                                            ? "bg-green-900/30 text-green-400" 
                                                            : "bg-green-100 text-green-800"
                                                        : tour.difficulty === 'Moderate'
                                                            ? theme === "dark"
                                                                ? "bg-yellow-900/30 text-yellow-400"
                                                                : "bg-yellow-100 text-yellow-800"
                                                            : theme === "dark"
                                                                ? "bg-red-900/30 text-red-400"
                                                                : "bg-red-100 text-red-800"
                                                }`}>
                                                    {tour.difficulty}
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex items-center justify-between">
                                            <div className="flex flex-wrap gap-2">
                                                {tour.highlights.slice(0, 3).map((highlight, index) => (
                                                    <span key={index} className={`px-3 py-1 rounded-full text-xs font-medium ${
                                                        theme === "dark"
                                                            ? "bg-gray-700 text-gray-300"
                                                            : "bg-gray-100 text-gray-700"
                                                    }`}>
                                                        {highlight}
                                                    </span>
                                                ))}
                                            </div>
                                            <button className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ease-linear transform hover:scale-105 hover:shadow-lg ${
                                                theme === "dark"
                                                    ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:from-blue-600 hover:to-purple-700"
                                                    : "bg-gradient-to-r from-pink-500 to-orange-500 text-white hover:from-pink-600 hover:to-orange-600"
                                            }`}>
                                                Book Now
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {filteredTours.length === 0 && (
                        <div className="text-center py-16">
                            <div className={`text-6xl mb-4 ${
                                theme === "dark" ? "text-gray-600" : "text-gray-400"
                            }`}>
                                🔍
                            </div>
                            <h3 className={`text-2xl font-bold mb-2 transition-colors duration-300 ${
                                theme === "dark" ? "text-gray-100" : "text-gray-900"
                            }`}>
                                No tours found
                            </h3>
                            <p className={`transition-colors duration-300 ${
                                theme === "dark" ? "text-gray-400" : "text-gray-600"
                            }`}>
                                Try adjusting your search criteria or filters
                            </p>
                        </div>
                    )}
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
                            Can't Find What You're Looking For?
                        </h2>
                        <p className={`text-xl mb-8 transition-colors duration-300 ${
                            theme === "dark" ? "text-gray-300" : "text-gray-600"
                        }`}>
                            We specialize in creating custom tours tailored to your interests and preferences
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
                                Create Custom Tour
                            </a>
                            <a 
                                href="/contact" 
                                className={`px-8 py-4 rounded-2xl border font-semibold text-lg transition-all duration-300 ease-linear transform hover:scale-105 hover:shadow-lg ${
                                    theme === "dark"
                                        ? "border-gray-600 text-gray-300 bg-gray-800 hover:bg-gray-700 hover:border-gray-500"
                                        : "border-gray-200 text-gray-700 bg-white hover:bg-gray-50 hover:border-gray-300"
                                }`}
                            >
                                Contact Us
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
