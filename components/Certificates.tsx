"use client";

import { motion } from "framer-motion";
import { certificates } from "@/data/certificates";
import { ExternalLink } from "lucide-react";
import Image from "next/image";

export default function Certificates() {
  return (
    <section id="certificates" className="min-h-screen py-20 px-4 relative flex flex-col items-center justify-center bg-[#0b0c10] overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-purple-900/20 via-transparent to-transparent pointer-events-none" />
      
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-20 z-10"
      >
        <h2 className="text-5xl md:text-6xl font-bold text-white mb-4 tracking-tighter">
          ACHIEVEMENTS & CERTIFICATIONS
        </h2>
        <div className="h-1 w-24 bg-gradient-to-r from-cyan-400 to-purple-600 mx-auto rounded-full" />
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto perspective-1000">
        {certificates.map((cert, index) => (
          <motion.div
            key={cert.id}
            initial={{ opacity: 0, rotateX: 20, y: 100 }}
            whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            whileHover={{ 
                scale: 1.05, 
                rotateX: 5, 
                rotateY: 5,
                boxShadow: "0 0 25px rgba(189, 0, 255, 0.3)" 
            }}
            className="relative bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 overflow-hidden transform-style-3d group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            
            <div className="relative z-10 flex flex-col h-full justify-between">
                <div>
                    <div className="h-40 bg-gray-800 rounded-lg mb-4 flex items-center justify-center overflow-hidden relative">
                        <Image 
                          src={cert.image} 
                          alt={cert.title}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        />
                    </div>
                    
                    <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-cyan-400 transition-colors">
                        {cert.title}
                    </h3>
                    <p className="text-purple-400 text-base font-medium mb-2">
                        {cert.organization}
                    </p>
                    <p className="text-gray-400 text-sm mb-4">
                        Issued: {cert.date}
                    </p>
                    <p className="text-gray-300 text-base mb-6">
                        {cert.description}
                    </p>
                </div>
                
                <a 
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-base text-gray-300 hover:text-white transition-colors group-hover:translate-x-1"
                >
                    View Credential <ExternalLink size={14} />
                </a>
            </div>
            
            {/* Decorative Glow Elements */}
            <div className="absolute -top-10 -right-10 w-20 h-20 bg-cyan-500/20 rounded-full blur-xl group-hover:bg-cyan-500/40 transition-all duration-500" />
            <div className="absolute -bottom-10 -left-10 w-20 h-20 bg-purple-500/20 rounded-full blur-xl group-hover:bg-purple-500/40 transition-all duration-500" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
