"use client";

import React from "react";
import MovieGrid from "@/components/movies/MovieGrid";
import { Search, Filter, SlidersHorizontal } from "lucide-react";
import { motion } from "framer-motion";

export default function MoviesPage() {
    return (
        <div className="min-h-screen bg-white pb-20">
            {/* Header Section */}
            <section className="pt-20 pb-12 px-4 max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
                    <div className="space-y-4">
                        <motion.h1
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="text-5xl font-black text-gray-900 tracking-tight"
                        >
                            Explore <span className="text-blue-600">Movies</span>
                        </motion.h1>
                        <p className="text-gray-500 font-medium max-w-lg">
                            Choose from the largest collection of blockbusters and independent films.
                            Experience cinema like never before.
                        </p>
                    </div>

                    <div className="flex items-center gap-3">
                        <button className="flex items-center gap-2 px-6 py-3 bg-gray-50 hover:bg-gray-100 border border-gray-100 rounded-2xl font-bold text-sm transition-all">
                            <Filter className="w-4 h-4" />
                            Latest
                        </button>
                        <button className="flex items-center gap-2 px-6 py-3 bg-gray-50 hover:bg-gray-100 border border-gray-100 rounded-2xl font-bold text-sm transition-all">
                            <SlidersHorizontal className="w-4 h-4" />
                            Filters
                        </button>
                    </div>
                </div>

                {/* Search Bar Secondary Overlay */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="relative max-w-2xl group"
                >
                    <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-blue-600 transition-colors" />
                    <input
                        type="text"
                        placeholder="Search by movie name, genre, actor..."
                        className="w-full bg-gray-50 hover:bg-gray-100 focus:bg-white border-transparent focus:border-blue-600 border-2 rounded-[24px] py-5 pl-16 pr-8 outline-none transition-all text-lg font-medium shadow-sm"
                    />
                </motion.div>
            </section>

            {/* Main Grid integration */}
            <MovieGrid />
        </div>
    );
}
