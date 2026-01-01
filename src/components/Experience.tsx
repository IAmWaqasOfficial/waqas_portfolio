"use client";
import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

export default function Experience() {
    return (
        <section id="experience" className="py-24 bg-gray-50 dark:bg-neutral-900 overflow-hidden relative">
            {/* Background Elements */}
            <div className="absolute top-20 left-[-100px] w-64 h-64 bg-blue-500/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-20 right-[-100px] w-64 h-64 bg-purple-500/10 rounded-full blur-3xl"></div>

            <div className="container mx-auto px-4 max-w-4xl relative z-10">
                <div className="text-center mb-20">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-400 mb-6"
                    >
                        Professional Journey
                    </motion.h2>
                    <motion.div
                        initial={{ opacity: 0, width: 0 }}
                        whileInView={{ opacity: 1, width: "100px" }}
                        viewport={{ once: true }}
                        className="h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full mb-6"
                    />
                </div>

                <div className="relative border-l-2 border-dashed border-gray-200 dark:border-gray-800 ml-6 md:ml-12 space-y-16">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="relative ml-8 md:ml-12"
                    >
                        <span className="absolute flex items-center justify-center w-12 h-12 bg-white dark:bg-neutral-950 border-4 border-blue-500 rounded-full -left-[54px] md:-left-[70px] shadow-lg shadow-blue-500/20 z-10">
                            <Briefcase className="w-5 h-5 text-blue-500" />
                        </span>
                        <div className="glass p-8 rounded-3xl border border-gray-100 dark:border-white/10 relative overflow-hidden group hover:border-blue-500/30 transition-colors duration-300">
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                <Briefcase size={100} />
                            </div>

                            <div className="relative z-10">
                                <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
                                    <div>
                                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Flutter App Developer</h3>
                                        <p className="text-lg text-blue-600 dark:text-blue-400 font-medium">Tech Solutions Inc. (Remote)</p>
                                    </div>
                                    <span className="px-4 py-2 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 rounded-full text-sm font-bold border border-blue-100 dark:border-blue-900/50">
                                        2024 - Present
                                    </span>
                                </div>
                                <ul className="space-y-3 mt-6">
                                    {[
                                        "Designed and developed scalable commercial mobile applications using Flutter and Dart.",
                                        "Implemented complex UI/UX designs from Figma with pixel-perfect precision.",
                                        "Integrated RESTful APIs and Firebase services for real-time data synchronization.",
                                        "Utilized Clean Architecture and Riverpod for efficient state management."
                                    ].map((item, idx) => (
                                        <li key={idx} className="flex items-start text-gray-600 dark:text-gray-300 leading-relaxed">
                                            <span className="mt-2 w-1.5 h-1.5 bg-blue-500 rounded-full mr-3 flex-shrink-0"></span>
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
