"use client";

import React, { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Star, Clock, Ticket } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface MovieCardProps {
    title: string;
    rating: number;
    genre: string;
    duration: string;
    image: string;
}

const MovieCard = ({ title, rating, genre, duration, image }: MovieCardProps) => {
    const ref = useRef<HTMLDivElement>(null);

    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x);
    const mouseYSpring = useSpring(y);

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!ref.current) return;

        const rect = ref.current.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;

        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;

        const xPct = mouseX / width - 0.5;
        const yPct = mouseY / height - 0.5;

        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -10 }}
            className="relative w-full aspect-[2/3] rounded-2xl cursor-pointer group antigravity-float"
        >
            {/* Glow Effect */}
            <div className="absolute inset-0 bg-blue-500/10 rounded-2xl blur-xl group-hover:bg-blue-500/20 transition-all duration-500" />

            {/* Card Content */}
            <div
                style={{ transform: "translateZ(50px)" }}
                className="relative h-full w-full bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm group-hover:shadow-2xl transition-shadow duration-500"
            >
                {/* Movie Poster */}
                <div className="relative h-2/3 w-full bg-gray-100">
                    <Image
                        src={image}
                        alt={title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute top-3 left-3 px-2 py-1 bg-white/90 backdrop-blur-md rounded-lg flex items-center gap-1 shadow-sm">
                        <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                        <span className="text-[10px] font-bold text-gray-900">{rating}</span>
                    </div>
                </div>

                {/* Details */}
                <div className="p-4 flex flex-col justify-between h-1/3">
                    <div>
                        <h3 className="font-bold text-gray-900 line-clamp-1 group-hover:text-blue-600 transition-colors">
                            {title}
                        </h3>
                        <p className="text-xs text-gray-500 mt-1">{genre}</p>
                    </div>

                    <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center gap-2 text-[10px] text-gray-400 font-medium">
                            <Clock className="w-3 h-3" />
                            <span>{duration}</span>
                        </div>
                        <motion.button
                            whileTap={{ scale: 0.95 }}
                            className="bg-gray-900 text-white p-2 rounded-lg group-hover:bg-blue-600 transition-colors"
                        >
                            <Ticket className="w-4 h-4" />
                        </motion.button>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default MovieCard;
