"use client";
import { motion } from "framer-motion";

const stats = [
    { label: "Years Experience", value: "1+" },
    { label: "Apps Deployed", value: "5+" },
    { label: "Satisfied Clients", value: "10+" },
    { label: "On-time Delivery", value: "100%" },
];

export default function Stats() {
    return (
        <div className="py-12 bg-blue-600 dark:bg-blue-900 overflow-hidden relative">
            <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-10"></div>
            <div className="container mx-auto px-4 max-w-7xl relative z-10">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.5 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="text-center"
                        >
                            <h3 className="text-4xl md:text-5xl font-black text-white mb-2">{stat.value}</h3>
                            <p className="text-blue-100 font-medium uppercase tracking-wider text-sm">{stat.label}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}
