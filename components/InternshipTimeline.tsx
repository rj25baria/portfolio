"use client";

import { motion } from "framer-motion";
import { internships } from "@/data/internships";
import { Briefcase, Calendar, ChevronRight } from "lucide-react";

export default function InternshipTimeline() {
  return (
    <section id="experience" className="min-h-screen py-20 bg-[#0b0c10] text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-purple-900/10 to-transparent pointer-events-none" />
      
      <div className="container mx-auto px-4 max-w-5xl">
        <motion.div
            initial={{ opacity: 0, y: -50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
        >
            <h2 className="text-5xl md:text-7xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-600 tracking-tighter">
                PROFESSIONAL EXPERIENCE
            </h2>
            <p className="text-gray-400 text-lg">My journey through the tech industry.</p>
        </motion.div>

        <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-4 md:left-1/2 transform -translate-x-1/2 w-1 h-full bg-gray-800">
                <motion.div 
                    initial={{ height: 0 }}
                    whileInView={{ height: "100%" }}
                    transition={{ duration: 2, ease: "linear" }}
                    className="w-full bg-gradient-to-b from-cyan-500 via-purple-500 to-cyan-500 box-glow"
                />
            </div>

            <div className="space-y-12 md:space-y-24">
                {internships.map((internship, index) => (
                    <motion.div
                        key={internship.id}
                        initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        viewport={{ once: true, margin: "-100px" }}
                        className={`relative flex flex-col md:flex-row items-center gap-8 ${
                            index % 2 === 0 ? "md:flex-row-reverse" : ""
                        }`}
                    >
                        {/* Timeline Node */}
                        <div className="absolute left-4 md:left-1/2 transform -translate-x-1/2 w-4 h-4 bg-black border-2 border-cyan-400 rounded-full z-10 shadow-[0_0_10px_#00f3ff]">
                            <div className="w-full h-full bg-cyan-400 rounded-full animate-ping opacity-75" />
                        </div>

                        {/* Content Card */}
                        <div className={`w-full md:w-[calc(50%-2rem)] ml-12 md:ml-0 p-6 glass-panel rounded-xl hover:bg-white/5 transition-colors duration-300 group border-l-4 ${
                            index % 2 === 0 ? "border-l-cyan-500 md:border-l-0 md:border-r-4 md:border-r-cyan-500 text-left md:text-right" : "border-l-purple-500 text-left"
                        }`}>
                            <div className={`flex items-center gap-4 mb-4 ${index % 2 === 0 ? "md:justify-end" : ""}`}>
                                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center overflow-hidden">
                                    <Briefcase className="text-black" size={24} />
                                </div>
                                <div>
                                    <h3 className="text-3xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                                        {internship.company}
                                    </h3>
                                    <p className="text-purple-400 font-medium text-lg">{internship.role}</p>
                                </div>
                            </div>

                            <div className={`flex items-center gap-2 text-gray-500 text-base mb-4 ${index % 2 === 0 ? "md:justify-end" : ""}`}>
                                <Calendar size={14} />
                                <span>{internship.duration}</span>
                            </div>

                            <ul className={`space-y-2 text-gray-300 mb-6 text-base ${index % 2 === 0 ? "md:items-end" : ""}`}>
                                {internship.description.map((point, i) => (
                                    <li key={i} className="flex items-start gap-2">
                                        <ChevronRight size={16} className="text-cyan-500 mt-1 flex-shrink-0" />
                                        <span>{point}</span>
                                    </li>
                                ))}
                            </ul>

                            <div className={`flex flex-wrap gap-2 ${index % 2 === 0 ? "md:justify-end" : ""}`}>
                                {internship.technologies.map((tech) => (
                                    <span key={tech} className="px-3 py-1 bg-gray-800 rounded-full text-xs text-cyan-300 border border-gray-700">
                                        {tech}
                                    </span>
                                ))}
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
