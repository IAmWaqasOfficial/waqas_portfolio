"use client";
import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";
import Image from "next/image";

const projects = [
    {
        title: "E-Commerce App",
        description: "A full-featured shopping application built for iOS and Android.",
        caseStudy: "Users needed a seamless shopping experience with real-time inventory updates. I implemented a Clean Architecture approach separating UI, Domain, and Data layers. Used Firebase Cloud Firestore for real-time syncing and Stripe for secure payments.",
        tech: ["Flutter", "Firebase", "Stripe", "Provider"],
        github: "https://github.com/waqasirshad/ecommerce-flutter",
        live: "https://play.google.com/store/apps/details?id=com.example.ecommerce",
        image: "/projects/ecommerce.png"
    },
    {
        title: "Social Media Platform",
        description: "A community app for connecting users with shared interests.",
        caseStudy: "The challenge was to handle high-concurrency feeds and real-time chat. I utilized optimized list rendering (ListView.builder) and Firebase Realtime Database. Implemented push notifications for instant engagement.",
        tech: ["Flutter", "Dart", "Firebase Auth", "Cloud Functions"],
        github: "https://github.com/waqasirshad/social-app",
        live: "#",
        image: "/projects/social.png"
    },
    {
        title: "Task Management Tool",
        description: "A productivity app for teams to organize workflows.",
        caseStudy: "Designed for offline-first usage. I used Hive for local storage to ensure users can access their tasks without internet. Synced data seamlessly when back online using a custom sync engine.",
        tech: ["Flutter", "Hive", "GetX", "SQFlite"],
        github: "https://waqasirshad/task-manager",
        live: "#",
        image: "/projects/task.png"
    },
    {
        title: "Chat Application",
        description: "Real-time messaging with end-to-end encryption.",
        caseStudy: "Privacy was the top priority. Implemented local encryption for messages. Built a robust socket-based entry system for instant message delivery and read receipts.",
        tech: ["Flutter", "Socket.io", "Node.js", "Riverpod"],
        github: "https://github.com/waqasirshad/chat-app",
        live: "#",
        image: "/projects/chat.png"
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
                        Featured Case Studies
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
                                        <div className="flex gap-4 md:hidden">
                                            <a href={project.github} className="text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"><Github size={20} /></a>
                                            <a href={project.live} className="text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400"><ExternalLink size={20} /></a>
                                        </div>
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
                                        <a href={project.github} className="flex items-center gap-2 text-gray-600 dark:text-gray-400 font-bold hover:text-gray-900 dark:hover:text-white transition-colors">
                                            <Github size={20} /> View Source
                                        </a>
                                        <a href={project.live} className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-bold hover:text-blue-700 dark:hover:text-blue-300 transition-colors">
                                            <ExternalLink size={20} /> Live Demo
                                        </a>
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
