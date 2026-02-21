"use client";

import React from "react";
import Link from "next/link";
import { Check, Ticket, ArrowRight, Download, Share2 } from "lucide-react";
import { motion } from "framer-motion";

export default function SuccessPage() {
    return (
        <div className="min-h-[80vh] flex items-center justify-center p-4 relative overflow-hidden">
            {/* Dynamic Background Elements */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-50/50 rounded-full blur-[100px] animate-pulse" />

            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: "spring", damping: 20 }}
                className="w-full max-w-2xl bg-white rounded-[40px] shadow-2xl p-8 md:p-16 border border-gray-100 relative z-10 text-center"
            >
                {/* Animated Checkmark */}
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{
                        type: "spring",
                        stiffness: 260,
                        damping: 20,
                        delay: 0.2
                    }}
                    className="w-24 h-24 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-10 shadow-xl shadow-blue-200"
                >
                    <Check className="w-12 h-12 text-white stroke-[3px]" />
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight"
                >
                    Booking Confirmed!
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="text-gray-500 mt-4 text-lg"
                >
                    Your seats have been reserved. Prepare for an <br className="hidden md:block" />
                    extraordinary cinematic experience.
                </motion.p>

                {/* Ticket Details Card */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="mt-12 p-8 bg-gray-50 rounded-[32px] border border-gray-100 flex flex-col md:flex-row items-center gap-8 text-left antigravity-float"
                >
                    <div className="w-24 h-36 bg-gray-200 rounded-2xl flex-shrink-0 relative overflow-hidden shadow-inner">
                        {/* Mock Poster gradient */}
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-indigo-600" />
                        <div className="absolute inset-0 flex items-center justify-center">
                            <Ticket className="w-8 h-8 text-white/50" />
                        </div>
                    </div>

                    <div className="flex-1 space-y-2">
                        <h3 className="text-xl font-bold text-gray-900">Dune: Part Two</h3>
                        <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-gray-500 font-medium">
                            <span>Date: Feb 28, 2024</span>
                            <span>Time: 04:45 PM</span>
                            <span className="text-blue-600">Seats: E7, E8</span>
                        </div>
                        <div className="pt-2">
                            <span className="text-xs font-bold uppercase tracking-widest text-gray-400">Transaction ID: #AG-9421-BL</span>
                        </div>
                    </div>

                    <div className="flex md:flex-col gap-3">
                        <button className="p-3 bg-white hover:bg-gray-100 rounded-xl border border-gray-200 transition-colors shadow-sm">
                            <Download className="w-5 h-5" />
                        </button>
                        <button className="p-3 bg-white hover:bg-gray-100 rounded-xl border border-gray-200 transition-colors shadow-sm">
                            <Share2 className="w-5 h-5" />
                        </button>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4"
                >
                    <Link
                        href="/bookings"
                        className="w-full sm:w-auto px-10 py-4 bg-black text-white rounded-full font-bold flex items-center justify-center gap-2 hover:bg-gray-800 transition-all shadow-xl active:scale-95"
                    >
                        Manage Bookings
                        <ArrowRight className="w-5 h-5" />
                    </Link>
                    <Link
                        href="/"
                        className="w-full sm:w-auto px-10 py-4 text-gray-600 hover:text-black font-bold transition-all"
                    >
                        Back to Home
                    </Link>
                </motion.div>
            </motion.div>
        </div>
    );
}
