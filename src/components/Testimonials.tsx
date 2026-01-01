"use client";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
    {
        name: "Sarah Johnson",
        role: "Product Manager",
        company: "TechStart",
        content: "Waqas transformed our rough idea into a polished, high-performance Flutter app. His attention to detail in the UI was impressive, and the code quality was top-notch.",
        avatar: "SJ"
    },
    {
        name: "David Chen",
        role: "Founder",
        company: "FitLife App",
        content: "Outstanding work! Waqas delivered the project ahead of schedule and handled the Firebase integration seamlessly. Highly recommended for any mobile dev need.",
        avatar: "DC"
    },
    {
        name: "Michael Smith",
        role: "CTO",
        company: "DevCorp",
        content: "A true professional. Waqas understands not just the code, but the business value behind it. The clean architecture he implemented made future updates a breeze.",
        avatar: "MS"
    }
];

export default function Testimonials() {
    return (
        <section id="testimonials" className="py-24 bg-white dark:bg-neutral-950 relative overflow-hidden">

            <div className="container mx-auto px-4 max-w-7xl relative z-10">
                <div className="text-center mb-20">
                    <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-blue-600 dark:text-blue-400 font-semibold tracking-wider uppercase text-sm"
                    >
                        Testimonials
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl font-bold mt-3 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-400 mb-6"
                    >
                        What Clients Say
                    </motion.h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((t, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="glass p-8 rounded-3xl border border-gray-100 dark:border-white/10 relative"
                        >
                            <div className="absolute top-6 right-8 text-blue-500/20">
                                <Quote size={60} />
                            </div>

                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-lg">
                                    {t.avatar}
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900 dark:text-white">{t.name}</h4>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">{t.role}, {t.company}</p>
                                </div>
                            </div>

                            <p className="text-gray-600 dark:text-gray-300 leading-relaxed italic relative z-10">
                                "{t.content}"
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
