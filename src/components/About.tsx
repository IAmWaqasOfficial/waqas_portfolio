"use client";
import { motion } from "framer-motion";

export default function About() {
    return (
        <section id="about" className="py-20 bg-white dark:bg-neutral-950">
            <div className="container mx-auto px-4 max-w-5xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                            About Me
                        </h2>
                        <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
                    </div>

                    <div className="flex flex-col md:flex-row items-center gap-10">
                        {/* <div className="w-full md:w-1/3">
               // Placeholder for Image if needed 
              <div className="aspect-square bg-gray-200 dark:bg-gray-800 rounded-2xl overflow-hidden relative">
                 <img src="/profile-placeholder.jpg" alt="Waqas Irshad" className="object-cover w-full h-full" />
              </div>
            </div> */}

                        <div className="w-full md:w-full space-y-6 text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                            <p>
                                Hi! I'm <span className="font-semibold text-gray-900 dark:text-white">Waqas Irshad</span>, a dedicated
                                <span className="text-blue-600 dark:text-blue-400 font-medium"> Flutter App Developer </span>
                                with 1 year of professional experience in crafting high-performance cross-platform mobile applications.
                            </p>
                            <p>
                                My passion lies in transforming ideas into reality using <span className="text-gray-900 dark:text-white font-medium">Flutter and Dart</span>.
                                I focus on writing clean, maintainable code and building intuitive user interfaces that provide exceptional user experiences across both iOS and Android platforms.
                            </p>
                            <p>
                                I have hands-on experience in integrating robust backends with <span className="text-gray-900 dark:text-white font-medium">Firebase (Auth, Firestore, Storage) and REST APIs</span>.
                                My development workflow emphasizes <span className="text-gray-900 dark:text-white font-medium">Clean Architecture, MVVM/MVC patterns</span>, and efficient state management solutions like Provider, Riverpod, and GetX.
                            </p>
                            <p>
                                When I'm not coding, I'm exploring the latest trends in mobile technology and refining my problem-solving skills to build better digital solutions.
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
