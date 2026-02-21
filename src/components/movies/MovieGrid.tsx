"use client";

import React, { useState } from "react";
import MovieCard from "./MovieCard";
import { motion } from "framer-motion";

const MOCK_MOVIES = [
    {
        id: 1,
        title: "Inception",
        rating: 8.8,
        genre: "Sci-Fi / Action",
        duration: "2h 28m",
        image: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=2070&auto=format&fit=crop",
    },
    {
        id: 2,
        title: "Interstellar",
        rating: 8.7,
        genre: "Sci-Fi / Drama",
        duration: "2h 49m",
        image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=2072&auto=format&fit=crop",
    },
    {
        id: 3,
        title: "The Dark Knight",
        rating: 9.0,
        genre: "Action / Crime",
        duration: "2h 32m",
        image: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?q=80&w=2070&auto=format&fit=crop",
    },
    {
        id: 4,
        title: "Dune: Part Two",
        rating: 8.9,
        genre: "Adventure / Sci-Fi",
        duration: "2h 46m",
        image: "https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=2094&auto=format&fit=crop",
    },
    {
        id: 5,
        title: "The Matrix",
        rating: 8.7,
        genre: "Action / Sci-Fi",
        duration: "2h 16m",
        image: "https://images.unsplash.com/photo-1621252179027-94459d278660?q=80&w=2070&auto=format&fit=crop",
    },
    {
        id: 6,
        title: "Oppenheimer",
        rating: 8.6,
        genre: "Biography / Drama",
        duration: "3h 0m",
        image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?q=80&w=2070&auto=format&fit=crop",
    },
];

const CATEGORIES = ["All", "Action", "Sci-Fi", "Drama", "Crime", "Comedy"];

const MovieGrid = () => {
    const [activeCategory, setActiveCategory] = useState("All");

    const filteredMovies = activeCategory === "All"
        ? MOCK_MOVIES
        : MOCK_MOVIES.filter(m => m.genre.includes(activeCategory));

    return (
        <section className="py-12 px-4 max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                <div>
                    <h2 className="text-3xl font-bold text-gray-900">Recommended for you</h2>
                    <p className="text-gray-500 mt-2">Discover the latest blockbusters and timeless classics.</p>
                </div>

                <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
                    {CATEGORIES.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${activeCategory === cat
                                    ? "bg-blue-600 text-white shadow-md shadow-blue-200"
                                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            <motion.div
                layout
                className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8"
            >
                {filteredMovies.map((movie) => (
                    <MovieCard key={movie.id} {...movie} />
                ))}
            </motion.div>
        </section>
    );
};

export default MovieGrid;
