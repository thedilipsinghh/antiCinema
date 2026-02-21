"use client";

import React from "react";
import Image from "next/image";
import { Ticket, Calendar, Clock, MapPin, ChevronRight, Download } from "lucide-react";
import { motion } from "framer-motion";

const MOCK_BOOKINGS = [
    {
        id: "AG-9421-BL",
        movie: "Dune: Part Two",
        date: "Feb 28, 2024",
        time: "04:45 PM",
        theater: "IMAX 3D, Central Mall",
        seats: "E7, E8",
        status: "Upcoming",
        image: "https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=2094&auto=format&fit=crop",
    },
    {
        id: "AG-8812-XC",
        movie: "Inception",
        date: "Jan 12, 2024",
        time: "07:30 PM",
        theater: "Screen 5, Luxury Cinema",
        seats: "C12",
        status: "Completed",
        image: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=2070&auto=format&fit=crop",
    },
];

export default function BookingsPage() {
    return (
        <div className="min-h-screen bg-white pb-20">
            <section className="pt-20 pb-12 px-4 max-w-5xl mx-auto">
                <div className="mb-12">
                    <motion.h1
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="text-5xl font-black text-gray-900 tracking-tight"
                    >
                        My <span className="text-blue-600">Bookings</span>
                    </motion.h1>
                    <p className="text-gray-500 mt-4 font-medium">Manage your tickets and viewing history.</p>
                </div>

                <div className="space-y-6">
                    {MOCK_BOOKINGS.map((booking, idx) => (
                        <motion.div
                            key={booking.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className="group relative bg-white border border-gray-100 rounded-[32px] p-6 flex flex-col md:flex-row items-center gap-8 hover:shadow-2xl hover:shadow-blue-100/50 transition-all duration-500 antigravity-float"
                            style={{ animationDelay: `${idx * -1.5}s` }}
                        >
                            <div className="w-full md:w-32 aspect-[2/3] relative rounded-2xl overflow-hidden shadow-lg">
                                <Image
                                    src={booking.image}
                                    alt={booking.movie}
                                    fill
                                    className="object-cover"
                                />
                            </div>

                            <div className="flex-1 space-y-4 w-full text-center md:text-left">
                                <div className="flex items-center justify-between">
                                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${booking.status === "Upcoming" ? "bg-blue-100 text-blue-600" : "bg-gray-100 text-gray-500"
                                        }`}>
                                        {booking.status}
                                    </span>
                                    <span className="text-[10px] font-bold text-gray-300">ID: {booking.id}</span>
                                </div>

                                <h2 className="text-2xl font-black text-gray-900 leading-none">{booking.movie}</h2>

                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-500 font-medium">
                                    <div className="flex items-center gap-2">
                                        <Calendar className="w-4 h-4 text-blue-500" />
                                        <span>{booking.date}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Clock className="w-4 h-4 text-blue-500" />
                                        <span>{booking.time}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Ticket className="w-4 h-4 text-blue-500" />
                                        <span className="text-blue-600 font-bold">{booking.seats}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <MapPin className="w-4 h-4 text-blue-500" />
                                        <span className="line-clamp-1">{booking.theater}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex gap-3 w-full md:w-auto">
                                <button className="flex-1 md:flex-none p-4 bg-gray-50 hover:bg-gray-100 rounded-2xl border border-gray-100 text-gray-900 transition-all">
                                    <Download className="w-5 h-5 mx-auto" />
                                </button>
                                <button className="flex-1 md:flex-none px-6 py-4 bg-black text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-gray-800 transition-all shadow-lg active:scale-95">
                                    Details
                                    <ChevronRight className="w-4 h-4" />
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>
        </div>
    );
}
