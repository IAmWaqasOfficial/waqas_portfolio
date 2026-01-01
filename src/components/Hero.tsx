"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";

export default function Hero() {
    return (
        <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white dark:bg-neutral-950">
            {/* Aurora Background Effect */}
            <div className="aurora-bg top-[-10%] left-[-10%] opacity-70"></div>
            <div className="aurora-bg bottom-[-10%] right-[-10%] opacity-70 animation-delay-2000"></div>

            <div className="container px-4 mx-auto relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <span className="inline-block px-4 py-2 rounded-full glass text-sm font-medium text-blue-600 dark:text-blue-300 mb-6 border border-blue-100 dark:border-blue-900">
                        👋 Hello, I'm
                    </span>
                    <h1 className="text-6xl md:text-8xl font-black tracking-tight mb-8">
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-400">
                            Waqas Irshad
                        </span>
                    </h1>
                    <h2 className="text-3xl md:text-4xl font-bold mb-8">
                        <span className="text-gradient">Flutter App Developer</span>
                    </h2>
                    <p className="max-w-2xl mx-auto text-xl text-gray-600 dark:text-gray-300 mb-12 leading-relaxed font-light">
                        Crafting <span className="font-semibold text-gray-900 dark:text-white">high-performance</span>, <span className="font-semibold text-gray-900 dark:text-white">pixel-perfect</span> mobile experiences with Flutter & Firebase.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                        <Link
                            href="#projects"
                            className="group relative px-8 py-4 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-semibold text-lg transition-all shadow-lg hover:shadow-blue-500/30 flex items-center gap-2 overflow-hidden"
                        >
                            <span className="relative z-10 flex items-center gap-2">View My Projects <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" /></span>
                            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </Link>
                        <Link
                            href="#contact"
                            className="px-8 py-4 rounded-full glass hover:bg-gray-100 dark:hover:bg-white/10 text-gray-900 dark:text-white font-medium text-lg transition-all border border-gray-200 dark:border-white/10"
                        >
                            Contact Me
                        </Link>
                    </div>
                </motion.div>


            </div>
        </section>
    );
}
