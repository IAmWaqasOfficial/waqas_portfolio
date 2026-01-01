"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
    Home, User, Briefcase, Workflow, Cpu, Grid, Mail, Layers, X, Menu, Sun, Moon
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "next-themes";

const Navbar = ({ onExpand, onCollapse }: { onExpand?: () => void, onCollapse?: () => void }) => {
    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false);
    const [activeTab, setActiveTab] = useState("Home");
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const navItems = [
        { name: "Home", href: "#home", icon: <Home size={20} /> },
        { name: "About", href: "#about", icon: <User size={20} /> },
        { name: "Services", href: "#services", icon: <Briefcase size={20} /> },
        { name: "Process", href: "#process", icon: <Workflow size={20} /> },
        { name: "Skills", href: "#skills", icon: <Cpu size={20} /> },
        { name: "Projects", href: "#projects", icon: <Grid size={20} /> },
        { name: "Experience", href: "#experience", icon: <Layers size={20} /> },
        { name: "Contact", href: "#contact", icon: <Mail size={20} /> },
    ];

    return (
        <>
            {/* Top Fixed Logo */}
            <div className="fixed top-6 left-6 z-50">
                <Link href="/" className="text-2xl font-bold text-gray-900 dark:text-white backdrop-blur-md bg-white/30 dark:bg-black/30 px-4 py-2 rounded-full border border-white/20">
                    Waqas<span className="text-blue-600">.dev</span>
                </Link>
            </div>

            {/* Top Fixed Theme Toggle */}
            <div className="fixed top-6 right-6 z-50 flex gap-4">
                {/* Mobile Menu Toggle Button */}
                <button
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    className="md:hidden p-3 rounded-full bg-white/80 dark:bg-black/80 backdrop-blur-md border border-gray-200 dark:border-white/10 text-gray-900 dark:text-white shadow-lg"
                >
                    {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
                </button>

                <button
                    onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                    className="p-3 rounded-full bg-white/80 dark:bg-black/80 backdrop-blur-md border border-gray-200 dark:border-white/10 text-gray-900 dark:text-white shadow-lg  hover:scale-110 transition-transform"
                    aria-label="Toggle Theme"
                >
                    {mounted && (theme === "dark" ? <Sun size={20} className="text-yellow-500" /> : <Moon size={20} className="text-blue-500" />)}
                </button>
            </div>

            {/* Vertical Floating Sidebar (Desktop) */}
            <motion.div
                initial={{ width: "64px" }}
                whileHover={{ width: "200px" }}
                onHoverStart={onExpand}
                onHoverEnd={onCollapse}
                className="fixed left-6 top-1/2 -translate-y-1/2 z-50 hidden md:block group/sidebar"
            >
                <div className="bg-transparent flex flex-col gap-2 h-auto transition-all duration-300">
                    {navItems.map((item) => (
                        <div key={item.name} className="relative">
                            <a
                                href={item.href}
                                onClick={() => setActiveTab(item.name)}
                                className={`relative flex items-center gap-4 px-3 py-2 rounded-xl transition-all duration-300 group ${activeTab === item.name ? "bg-white/10 text-white shadow-lg shadow-blue-500/20" : "hover:bg-white/5 text-gray-300 hover:text-white"}`}
                            >
                                <span className="relative z-10 shrink-0">
                                    {item.icon}
                                </span>

                                <span className="relative z-10 text-sm font-semibold whitespace-nowrap overflow-hidden opacity-0 group-hover/sidebar:opacity-100 transition-opacity duration-300 delay-100">
                                    {item.name}
                                </span>

                                {/* Active Indicator Background */}
                                {activeTab === item.name && (
                                    <motion.div
                                        layoutId="activeTabSidebar"
                                        className="absolute inset-0 bg-white/10 rounded-xl border border-white/20"
                                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                    />
                                )}
                            </a>
                        </div>
                    ))}
                </div>
            </motion.div>

            {/* Mobile Navigation Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        className="fixed bottom-24 right-6 left-6 z-40 md:hidden"
                    >
                        <div className="glass p-4 rounded-3xl border border-white/20 shadow-2xl bg-white/90 dark:bg-neutral-900/90 backdrop-blur-xl">
                            <div className="grid grid-cols-4 gap-4">
                                {navItems.map((item) => (
                                    <a
                                        key={item.name}
                                        href={item.href}
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className="flex flex-col items-center gap-1 p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-white/5 transition-colors"
                                    >
                                        <div className="text-blue-600 dark:text-blue-400">
                                            {item.icon}
                                        </div>
                                        <span className="text-[10px] font-medium text-gray-600 dark:text-gray-300">
                                            {item.name}
                                        </span>
                                    </a>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;
