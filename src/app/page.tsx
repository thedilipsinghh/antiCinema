"use client";

import MovieGrid from "@/components/movies/MovieGrid";
import { Search, Play, ArrowRight, Ticket } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-20 pb-16 overflow-hidden">
        {/* Antigravity Decorative Elements */}
        <div className="absolute top-1/4 left-10 w-24 h-24 bg-blue-100/50 rounded-full blur-3xl antigravity-float" />
        <div className="absolute top-1/2 right-20 w-32 h-32 bg-purple-100/50 rounded-full blur-3xl antigravity-float" style={{ animationDelay: "-2s" }} />

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-sm font-medium border border-blue-100"
            >
              <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse" />
              Now Playing: Dune: Part Two
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-7xl font-extrabold tracking-tight text-gray-900"
            >
              Book Movies in <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Zero Gravity</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-lg text-gray-500 md:px-20"
            >
              Experience the next generation of movie booking. Minimal design,
              physics-based interactions, and a seamless experience.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
            >
              <button className="w-full sm:w-auto px-8 py-4 bg-black text-white rounded-full font-bold flex items-center justify-center gap-2 hover:bg-gray-800 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 active:scale-95">
                <Ticket className="w-5 h-5" />
                Book Now
              </button>
              <button className="w-full sm:w-auto px-8 py-4 bg-white border border-gray-200 text-gray-900 rounded-full font-bold flex items-center justify-center gap-2 hover:bg-gray-50 transition-all hover:-translate-y-1 active:scale-95">
                <Play className="w-5 h-5 fill-current" />
                Watch Trailer
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats / Features */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { label: "Movies", value: "250+" },
            { label: "Theaters", value: "50+" },
            { label: "Active Users", value: "100k+" },
            { label: "Cities", value: "12" },
          ].map((stat, idx) => (
            <div key={idx} className="text-center group cursor-default">
              <div className="text-3xl font-bold bg-clip-text bg-gradient-to-b from-gray-900 to-gray-500">{stat.value}</div>
              <div className="text-sm text-gray-400 font-medium group-hover:text-blue-500 transition-colors uppercase tracking-widest">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      <MovieGrid />
    </div>
  );
}
