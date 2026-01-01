"use client";
import { motion } from "framer-motion";
import { Smartphone, Layout, Server, MessageSquare } from "lucide-react";

const services = [
    {
        title: "Mobile App Development",
        description: "Transforming your ideas into high-performance, cross-platform mobile applications using Flutter. I build apps that run smoothly on both iOS and Android from a single codebase.",
        icon: <Smartphone className="w-10 h-10 text-white" />,
        color: "bg-blue-500",
        gradient: "from-blue-500 to-blue-600"
    },
    {
        title: "UI/UX Implementation",
        description: "Translating your Figma designs into pixel-perfect code. I pay close attention to every detail, ensuring animations, responsiveness, and interactions match your vision.",
        icon: <Layout className="w-10 h-10 text-white" />,
        color: "bg-purple-500",
        gradient: "from-purple-500 to-purple-600"
    },
    {
        title: "Backend Integration",
        description: "Connecting your mobile app to powerful backends. Whether it's Firebase, REST APIs, or GraphQL, I ensure secure and efficient data flow for your application.",
        icon: <Server className="w-10 h-10 text-white" />,
        color: "bg-green-500",
        gradient: "from-green-500 to-green-600"
    },
    {
        title: "App Consultation",
        description: "Not sure where to start? I provide consultation on app architecture, technology choices, and roadmap planning to set your project up for success.",
        icon: <MessageSquare className="w-10 h-10 text-white" />,
        color: "bg-orange-500",
        gradient: "from-orange-500 to-orange-600"
    }
];

export default function Services() {
    return (
        <section id="services" className="py-24 bg-white dark:bg-neutral-950 relative overflow-hidden">
            {/* Decorational Elements */}
            <div className="absolute top-1/2 left-0 w-full h-[500px] bg-gradient-to-r from-blue-500/5 to-purple-500/5 -skew-y-12 transform -translate-y-1/2 pointer-events-none"></div>

            <div className="container mx-auto px-4 max-w-6xl relative z-10">
                <div className="text-center mb-20">
                    <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-blue-600 dark:text-blue-400 font-semibold tracking-wider uppercase text-sm"
                    >
                        What I Do
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl font-bold mt-3 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-400 mb-6"
                    >
                        My Services
                    </motion.h2>
                    <motion.div
                        initial={{ opacity: 0, width: 0 }}
                        whileInView={{ opacity: 1, width: "100px" }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full mb-6"
                    />
                    <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                        I offer a full range of mobile development services to help you build, launch, and grow your digital product.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ y: -10 }}
                            className="glass p-8 rounded-3xl border border-gray-100 dark:border-white/10 hover:border-blue-500/30 transition-all duration-300 group"
                        >
                            <div className={`w-16 h-16 rounded-2xl ${service.color} bg-gradient-to-br ${service.gradient} flex items-center justify-center shadow-lg shadow-blue-500/20 mb-8 group-hover:scale-110 transition-transform duration-300`}>
                                {service.icon}
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 group-hover:text-blue-600 transition-colors">
                                {service.title}
                            </h3>
                            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                                {service.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
