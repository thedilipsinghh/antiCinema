"use client";

import React from "react";
import Image from "next/image";
import { Star, Clock, Calendar, MapPin, ChevronLeft, Share2, Heart } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import SeatMap from "@/components/booking/SeatMap";

export default function MovieDetailsPage() {
    return (
        <div className="min-h-screen bg-white">
            {/* Backdrop Section */}
            <div className="relative h-[40vh] md:h-[60vh] w-full overflow-hidden">
                <Image
                    src="https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=2094&auto=format&fit=crop"
                    alt="Backdrop"
                    fill
                    className="object-cover opacity-30 blur-sm scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white via-white/50 to-transparent" />

                {/* Navigation Over Backdrop */}
                <div className="absolute top-8 left-4 right-4 max-w-7xl mx-auto flex items-center justify-between z-20">
                    <Link href="/" className="p-3 bg-white/80 backdrop-blur-md rounded-full shadow-lg hover:scale-110 transition-transform">
                        <ChevronLeft className="w-6 h-6" />
                    </Link>
                    <div className="flex gap-4">
                        <button className="p-3 bg-white/80 backdrop-blur-md rounded-full shadow-lg hover:scale-110 transition-transform">
                            <Share2 className="w-5 h-5" />
                        </button>
                        <button className="p-3 bg-white/80 backdrop-blur-md rounded-full shadow-lg hover:scale-110 transition-transform text-red-500">
                            <Heart className="w-5 h-5 fill-current" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Content Section */}
            <div className="max-w-7xl mx-auto px-4 -mt-32 relative z-10 pb-20">
                <div className="flex flex-col md:flex-row gap-12">
                    {/* Movie Poster */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="w-full md:w-80 flex-shrink-0"
                    >
                        <div className="aspect-[2/3] relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white antigravity-float">
                            <Image
                                src="https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=2094&auto=format&fit=crop"
                                alt="Dune: Part Two"
                                fill
                                className="object-cover"
                            />
                        </div>
                    </motion.div>

                    {/* Details */}
                    <div className="flex-1 space-y-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                        >
                            <div className="flex flex-wrap items-center gap-3 mb-4">
                                <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-xs font-bold uppercase tracking-wider">Sci-Fi</span>
                                <span className="px-3 py-1 bg-indigo-100 text-indigo-600 rounded-full text-xs font-bold uppercase tracking-wider">Adventure</span>
                                <div className="flex items-center gap-1 ml-auto md:ml-0">
                                    <Star className="w-5 h-5 text-yellow-500 fill-current" />
                                    <span className="font-bold text-xl">8.9</span>
                                    <span className="text-gray-400 text-sm font-medium">(2.4k reviews)</span>
                                </div>
                            </div>
                            <h1 className="text-4xl md:text-6xl font-black text-gray-900 tracking-tight">Dune: Part Two</h1>
                            <div className="flex flex-wrap items-center gap-6 mt-6 text-gray-500 font-medium">
                                <div className="flex items-center gap-2">
                                    <Clock className="w-5 h-5 text-blue-500" />
                                    <span>2h 46m</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Calendar className="w-5 h-5 text-blue-500" />
                                    <span>Feb 28, 2024</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <MapPin className="w-5 h-5 text-blue-500" />
                                    <span>IMAX 3D</span>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="space-y-4"
                        >
                            <h2 className="text-2xl font-bold">Synopsis</h2>
                            <p className="text-gray-600 leading-relaxed text-lg">
                                Paul Atreides unites with Chani and the Fremen while on a warpath of revenge against the conspirators who destroyed his family. Facing a choice between the love of his life and the fate of the known universe, he endeavors to prevent a terrible future only he can foresee.
                            </p>
                        </motion.div>

                        {/* Selection Section */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="space-y-6 pt-8 border-t"
                        >
                            <div className="flex items-center justify-between">
                                <h2 className="text-2xl font-bold">Select Seats</h2>
                                <div className="flex gap-2">
                                    <div className="px-4 py-2 bg-gray-100 rounded-xl text-sm font-bold">12:30 PM</div>
                                    <div className="px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-bold">04:45 PM</div>
                                    <div className="px-4 py-2 bg-gray-100 rounded-xl text-sm font-bold">09:15 PM</div>
                                </div>
                            </div>

                            <SeatMap />
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
}
