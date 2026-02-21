"use client";

import React from "react";
import { User, Settings, CreditCard, Bell, Shield, LogOut, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

export default function ProfilePage() {
    const menuItems = [
        { icon: User, label: "Personal Information", desc: "Update your name and contact info" },
        { icon: CreditCard, label: "Payment Methods", desc: "Manage your saved cards" },
        { icon: Bell, label: "Notifications", desc: "Manage your alerts and news" },
        { icon: Shield, label: "Security", desc: "Change password and 2FA" },
        { icon: Settings, label: "Settings", desc: "App preferences and display" },
    ];

    return (
        <div className="min-h-screen bg-white pb-20">
            <section className="pt-20 pb-12 px-4 max-w-3xl mx-auto">
                <div className="flex flex-col items-center text-center mb-12">
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="w-32 h-32 bg-gray-100 rounded-[40px] flex items-center justify-center mb-6 shadow-xl relative group antigravity-float"
                    >
                        <User className="w-16 h-16 text-gray-300" />
                        <div className="absolute inset-0 bg-blue-600/10 rounded-[40px] opacity-0 group-hover:opacity-100 transition-opacity" />
                    </motion.div>
                    <motion.h1
                        initial={{ y: 10, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        className="text-4xl font-black text-gray-900 tracking-tight"
                    >
                        John Doe
                    </motion.h1>
                    <p className="text-gray-500 font-medium">john.doe@example.com</p>
                </div>

                <div className="space-y-4">
                    {menuItems.map((item, idx) => (
                        <motion.div
                            key={item.label}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.05 }}
                            className="group flex items-center gap-6 p-6 bg-white border border-gray-100 rounded-3xl hover:border-blue-100 hover:shadow-xl hover:shadow-blue-50/50 transition-all cursor-pointer"
                        >
                            <div className="w-12 h-12 bg-gray-50 group-hover:bg-blue-50 rounded-2xl flex items-center justify-center transition-colors">
                                <item.icon className="w-6 h-6 text-gray-400 group-hover:text-blue-600 transition-colors" />
                            </div>
                            <div className="flex-1">
                                <h3 className="font-bold text-gray-900">{item.label}</h3>
                                <p className="text-xs text-gray-400 font-medium mt-1 uppercase tracking-wider">{item.desc}</p>
                            </div>
                            <ChevronRight className="w-5 h-5 text-gray-300 group-hover:text-blue-600 transition-colors" />
                        </motion.div>
                    ))}

                    <motion.button
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="w-full mt-8 p-6 flex items-center justify-center gap-3 text-red-500 font-bold hover:bg-red-50 rounded-3xl transition-colors"
                    >
                        <LogOut className="w-5 h-5" />
                        Sign Out
                    </motion.button>
                </div>
            </section>
        </div>
    );
}
