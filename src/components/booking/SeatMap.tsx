"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface Seat {
    id: string;
    row: string;
    number: number;
    status: "available" | "selected" | "booked";
}

const ROWS = ["A", "B", "C", "D", "E", "F", "G"];
const SEATS_PER_ROW = 12;

const SeatMap = () => {
    const [selectedSeats, setSelectedSeats] = useState<string[]>([]);

    const toggleSeat = (id: string, status: string) => {
        if (status === "booked") return;

        setSelectedSeats((prev) =>
            prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
        );
    };

    return (
        <div className="flex flex-col items-center py-12 px-4 bg-gray-50 rounded-3xl border border-gray-100 shadow-inner overflow-hidden">
            {/* Screen */}
            <div className="w-full max-w-2xl mb-20 relative">
                <div
                    className="h-2 bg-blue-600/30 rounded-full blur-md"
                    style={{ boxShadow: "0 -20px 40px -10px rgba(37, 99, 235, 0.4)" }}
                />
                <div className="absolute top-4 left-1/2 -translate-x-1/2 text-[10px] font-bold text-gray-400 uppercase tracking-[0.5em]">
                    Screen
                </div>
            </div>

            {/* Seats Grid */}
            <div className="grid gap-4 perspective-1000">
                {ROWS.map((row) => (
                    <div key={row} className="flex items-center gap-4">
                        <span className="w-4 text-[10px] font-bold text-gray-300">{row}</span>
                        <div className="flex gap-2 sm:gap-3">
                            {Array.from({ length: SEATS_PER_ROW }).map((_, idx) => {
                                const id = `${row}${idx + 1}`;
                                const isSelected = selectedSeats.includes(id);
                                const isBooked = ["B4", "B5", "E7", "E8", "E9"].includes(id);
                                const status = isBooked ? "booked" : isSelected ? "selected" : "available";

                                return (
                                    <motion.button
                                        key={id}
                                        whileHover={{ scale: 1.2, z: 20 }}
                                        whileTap={{ scale: 0.9 }}
                                        onClick={() => toggleSeat(id, status)}
                                        className={cn(
                                            "w-6 h-7 sm:w-8 sm:h-10 rounded-lg flex items-center justify-center transition-all duration-300 relative",
                                            status === "available" && "bg-white border border-gray-200 text-gray-400 hover:border-blue-400 hover:text-blue-500 shadow-sm",
                                            status === "selected" && "bg-blue-600 text-white shadow-lg shadow-blue-200 border-none",
                                            status === "booked" && "bg-gray-200 cursor-not-allowed text-gray-400 border-none"
                                        )}
                                    >
                                        <span className="text-[10px] font-bold">{idx + 1}</span>
                                        {isSelected && (
                                            <motion.div
                                                layoutId="active-glow"
                                                className="absolute inset-0 bg-blue-400 rounded-lg blur-xl opacity-20"
                                            />
                                        )}
                                    </motion.button>
                                );
                            })}
                        </div>
                        <span className="w-4 text-[10px] font-bold text-gray-300">{row}</span>
                    </div>
                ))}
            </div>

            {/* Legend */}
            <div className="mt-12 flex items-center gap-8 bg-white py-4 px-8 rounded-full shadow-sm border border-gray-100">
                {[
                    { label: "Available", color: "bg-white border" },
                    { label: "Selected", color: "bg-blue-600" },
                    { label: "Booked", color: "bg-gray-200" },
                ].map((item) => (
                    <div key={item.label} className="flex items-center gap-2">
                        <div className={cn("w-4 h-4 rounded-md", item.color)} />
                        <span className="text-xs font-semibold text-gray-600">{item.label}</span>
                    </div>
                ))}
            </div>

            {/* Booking Summary Floating Panel */}
            {selectedSeats.length > 0 && (
                <motion.div
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="fixed bottom-8 left-1/2 -translate-x-1/2 w-[90%] max-w-lg bg-black text-white p-6 rounded-3xl shadow-2xl z-50 flex items-center justify-between"
                >
                    <div>
                        <p className="text-gray-400 text-xs font-medium uppercase tracking-wider">Total Seats: {selectedSeats.length}</p>
                        <h4 className="text-2xl font-bold">${selectedSeats.length * 15}.00</h4>
                    </div>
                    <button className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold transition-all active:scale-95 shadow-lg shadow-blue-500/20">
                        Confirm Booking
                    </button>
                </motion.div>
            )}
        </div>
    );
};

export default SeatMap;
