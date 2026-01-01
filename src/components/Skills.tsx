"use client";
import { motion } from "framer-motion";
import { Smartphone, Database, PenTool, Layout, Server, GitBranch } from "lucide-react";

const skills = [
    {
        category: "Mobile Development",
        icon: <Smartphone className="w-8 h-8 text-blue-500" />,
        items: ["Flutter", "Dart", "Clean Architecture", "MVVM/MVC", "State Management (Provider, Riverpod, GetX)"],
    },
    {
        category: "Backend & Services",
        icon: <Database className="w-8 h-8 text-green-500" />,
        items: ["Firebase (Auth, Firestore, Storage)", "RESTful APIs", "Cloud Functions", "Push Notifications", "Google Maps Integration"],
    },
    {
        category: "Tools & DevOps",
        icon: <GitBranch className="w-8 h-8 text-purple-500" />,
        items: ["Git & GitHub/GitLab", "CI/CD (Codemagic, GitHub Actions)", "Postman", "Figma to Flutter", "App Store & Play Store Deployment"],
    },
];

export default function Skills() {
    return (
        <section id="skills" className="py-24 relative overflow-hidden bg-gray-50 dark:bg-neutral-950/50">
            {/* Background decoration */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
                <div className="absolute top-20 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-20 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
            </div>

            <div className="container mx-auto px-4 max-w-6xl relative z-10">
                <div className="text-center mb-20">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-400 mb-6"
                    >
                        Technical Expertise
                    </motion.h2>
                    <motion.div
                        initial={{ opacity: 0, width: 0 }}
                        whileInView={{ opacity: 1, width: "100px" }}
                        viewport={{ once: true }}
                        className="h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full mb-6"
                    />
                    <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                        A robust arsenal of tools and technologies I use to create world-class applications.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {skills.map((skill, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ y: -10 }}
                            className="glass p-8 rounded-3xl hover:border-blue-500/30 transition-all duration-300 group"
                        >
                            <div className="mb-6 bg-gradient-to-br from-blue-50 to-white dark:from-neutral-800 dark:to-neutral-900 p-4 rounded-2xl w-fit shadow-inner group-hover:scale-110 transition-transform duration-300">
                                {skill.icon}
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 group-hover:text-blue-500 transition-colors">
                                {skill.category}
                            </h3>
                            <ul className="space-y-4">
                                {skill.items.map((item, idx) => (
                                    <li key={idx} className="flex items-center text-gray-600 dark:text-gray-300 font-medium">
                                        <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-3 shadow-[0_0_8px_rgba(59,130,246,0.5)]"></div>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
