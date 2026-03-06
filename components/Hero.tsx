"use client";

import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import Link from "next/link";
import Magnetic from "./Magnetic";

export default function Hero() {
  return (
    <section className="relative h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden z-10">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0b0c10]/80 pointer-events-none" />
      
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="z-20"
      >
        <h1 className="text-5xl md:text-8xl font-bold mb-4 tracking-tighter">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-600 animate-gradient-x">
            RANJAN BARIA
          </span>
        </h1>
        
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="text-xl md:text-2xl text-gray-300 mb-8 font-light tracking-wide"
        >
          Frontend Developer <span className="text-cyan-400">|</span> React & Next.js Engineer <span className="text-purple-500">|</span> AI Enthusiast
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 1.2 }}
          className="flex flex-col md:flex-row gap-6 justify-center items-center"
        >
          <Magnetic>
            <Link 
              href="#projects"
              className="px-8 py-3 rounded-full bg-transparent border border-cyan-400 text-cyan-400 hover:bg-cyan-400/10 hover:shadow-[0_0_20px_rgba(0,243,255,0.5)] transition-all duration-300 uppercase tracking-widest text-sm font-semibold backdrop-blur-sm block"
            >
              Explore Projects
            </Link>
          </Magnetic>
          
          <Magnetic>
            <a 
              href="/Resume_24_02_2026_10_35_42_am.pdf" 
              target="_blank"
              className="px-8 py-3 rounded-full bg-purple-600 text-white hover:bg-purple-700 hover:shadow-[0_0_20px_rgba(189,0,255,0.5)] transition-all duration-300 uppercase tracking-widest text-sm font-semibold block"
            >
              Download Resume
            </a>
          </Magnetic>
        </motion.div>

        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="mt-12 flex gap-6 justify-center text-gray-400"
        >
            <Magnetic>
                <Link href="https://github.com/rj25baria/" target="_blank" className="hover:text-white transition-colors block">
                    <Github size={24} />
                </Link>
            </Magnetic>
            <Magnetic>
                <Link href="https://www.linkedin.com/in/ranjan-baria-21aa70288/" target="_blank" className="hover:text-white transition-colors block">
                    <Linkedin size={24} />
                </Link>
            </Magnetic>
            <Magnetic>
                <Link href="mailto:ranjan.baria25@gmail.com" className="hover:text-white transition-colors block">
                    <Mail size={24} />
                </Link>
            </Magnetic>
        </motion.div>
      </motion.div>
      
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, delay: 2 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-gray-500"
      >
        <ArrowDown size={32} />
      </motion.div>
    </section>
  );
}
