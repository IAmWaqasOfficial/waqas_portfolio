"use client";
import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";
import Image from "next/image";

const projects = [
    {
        title: "Uni Timetable App",
        description: "A comprehensive university scheduling application built with Flutter & Firebase.",
        caseStudy: "The request was to build a centralized platform for university class management. I implemented a robust role-based access control system using Firebase Auth to handle teachers and students differently. Firestore was structured to allow fast section-wise data retrieval, ensuring a smooth timetable viewing experience even with high concurrent usage.",
        tech: ["Flutter", "Firebase Auth", "Firestore", "Provider"],
        image: "/projects/timetable.png"
    },
    {
        title: "Superstore Manager",
        description: "An asset and advertisement management system for superstores.",
        caseStudy: "Managing disparate store assets and ads required a real-time solution. I utilized Firebase's real-time capabilities to keep stock and ad display in perfect sync across multiple store terminals. Implemented a complex state management strategy to handle offline modifications and sync them back when online.",
        tech: ["Flutter", "Firebase", "GetX"],
        image: "/projects/superstore.png"
    },
    {
        title: "E-Commerce App",
        description: "A full-featured shopping application built for iOS and Android.",
        caseStudy: "Users needed a seamless shopping experience with real-time inventory updates. I implemented a Clean Architecture approach separating UI, Domain, and Data layers. Used Firebase Cloud Firestore for real-time syncing and Stripe for secure payments.",
        tech: ["Flutter", "Firebase", "Stripe", "Provider"],
        image: "/projects/ecommerce.png"
    },
    {
        title: "Social Media Platform",
        description: "A community app for connecting users with shared interests.",
        caseStudy: "The challenge was to handle high-concurrency feeds and real-time chat. I utilized optimized list rendering (ListView.builder) and Firebase Realtime Database. Implemented push notifications for instant engagement.",
        tech: ["Flutter", "Dart", "Firebase"],
        image: "/projects/social.png"
    }
];

export default function Projects() {
    return (
        <section id="projects" className="py-24 bg-white dark:bg-neutral-950">
            <div className="container mx-auto px-4 max-w-7xl">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-400 mb-6"
                    >
                        Featured Projects
                    </motion.h2>
                    <motion.div
                        initial={{ opacity: 0, width: 0 }}
                        whileInView={{ opacity: 1, width: "100px" }}
                        viewport={{ once: true }}
                        className="h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full mb-6"
                    />
                    <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                        Deep dives into my recent work, highlighting the technical challenges and solutions.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-12">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="group relative rounded-3xl overflow-hidden glass border border-gray-200 dark:border-white/10 hover:border-blue-500/50 transition-colors duration-300"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                            <div className="p-8 md:p-12 relative z-10 grid md:grid-cols-2 gap-8 items-center">
                                <div>
                                    <div className="flex justify-between items-start mb-6">
                                        <h3 className="text-3xl font-bold text-gray-900 dark:text-white group-hover:text-blue-500 transition-colors">
                                            {project.title}
                                        </h3>
                                    </div>

                                    <div className="mb-6">
                                        <h4 className="text-sm font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wide mb-2">The Challenge & Solution</h4>
                                        <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-lg">
                                            {project.caseStudy}
                                        </p>
                                    </div>

                                    <div className="flex flex-wrap gap-3 mb-8">
                                        {project.tech.map((tech, idx) => (
                                            <span
                                                key={idx}
                                                className="px-4 py-1.5 text-sm font-medium rounded-full bg-gray-100 dark:bg-white/5 text-gray-700 dark:text-gray-300 border border-transparent dark:border-white/5"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="hidden md:flex gap-6">

                                    </div>
                                </div>

                                {/* Placeholder for an image or a visual representation of the app */}
                                <div className="hidden md:flex items-center justify-center w-full h-64 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-neutral-800 dark:to-neutral-900 rounded-2xl border-4 border-white dark:border-neutral-800 shadow-2xl transform group-hover:scale-105 transition-transform duration-500">
                                    <div className="text-center p-6">
                                        <span className="text-5xl mb-2 block">📱</span>
                                        <p className="text-gray-500 dark:text-gray-400 font-medium">App Preview</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-20 text-center">
                    <a
                        href="https://github.com"
                        target="_blank"
                        className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-bold text-lg hover:scale-105 transition-transform"
                    >
                        View more on GitHub <ArrowRight size={20} />
                    </a>
                </div>
            </div>
        </section>
    );
}

import { ArrowRight } from "lucide-react";
