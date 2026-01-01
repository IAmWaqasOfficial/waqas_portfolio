"use client";
import { motion } from "framer-motion";
import { Search, PenTool, Code2, Rocket } from "lucide-react";

const steps = [
    {
        id: "01",
        title: "Discovery",
        description: "We start by discussing your vision, requirements, and business goals. I ensure we're on the same page before writing a single line of code.",
        icon: <Search className="w-6 h-6" />,
    },
    {
        id: "02",
        title: "Design & Plan",
        description: "I review your designs (or help create them) and plan the app architecture. This phase ensures a solid foundation for scalability.",
        icon: <PenTool className="w-6 h-6" />,
    },
    {
        id: "03",
        title: "Development",
        description: "The magic happens here. I build your app using Flutter, following best practices like Clean Architecture and Test-Driven Development.",
        icon: <Code2 className="w-6 h-6" />,
    },
    {
        id: "04",
        title: "Launch",
        description: "After rigorous testing, I help you deploy your app to the Apple App Store and Google Play Store, ensuring a smooth launch.",
        icon: <Rocket className="w-6 h-6" />,
    }
];

export default function Workflow() {
    return (
        <section id="process" className="py-24 bg-gray-50 dark:bg-neutral-900/50 relative overflow-hidden">
            <div className="container mx-auto px-4 max-w-7xl relative z-10">
                <div className="text-center mb-20">
                    <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-blue-600 dark:text-blue-400 font-semibold tracking-wider uppercase text-sm"
                    >
                        How I Work
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl font-bold mt-3 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-400 mb-6"
                    >
                        My Process
                    </motion.h2>
                    <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                        A streamlined workflow designed to deliver high-quality results on time and within budget.
                    </p>
                </div>

                <div className="relative">
                    {/* Connecting Line (Desktop) */}
                    <div className="hidden md:block absolute top-[60px] left-0 w-full h-1 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-blue-500/20 rounded-full"></div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                        {steps.map((step, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.2 }}
                                className="relative group text-center md:text-left"
                            >
                                <div className="flex flex-col items-center md:items-start">
                                    <div className="w-12 h-12 rounded-full bg-white dark:bg-neutral-800 border-4 border-white dark:border-neutral-900 shadow-xl flex items-center justify-center z-10 mb-6 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 transform md:ml-0 md:mr-auto">
                                        <div className="group-hover:hidden text-blue-600 dark:text-blue-400">{step.icon}</div>
                                        <div className="hidden group-hover:block">{step.icon}</div>
                                    </div>

                                    <div className="glass p-6 rounded-2xl border border-gray-100 dark:border-white/5 hover:border-blue-500/20 transition-all w-full min-h-[220px]">
                                        <span className="block text-4xl font-black text-gray-200 dark:text-neutral-800 mb-4 absolute top-4 right-4 z-0 pointer-events-none opacity-50">
                                            {step.id}
                                        </span>
                                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 relative z-10">{step.title}</h3>
                                        <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed relative z-10">
                                            {step.description}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
