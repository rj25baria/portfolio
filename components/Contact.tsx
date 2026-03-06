"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Twitter } from "lucide-react";
import { useState } from "react";
import ResumeDownloadButton from "./ResumeDownloadButton";

export default function Contact() {
  const [status, setStatus] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("Sending...");
    // Handle form submission logic here
    setTimeout(() => setStatus("Message Sent!"), 2000);
  };

  return (
    <section id="contact" className="py-20 bg-[#0b0c10]">
      <div className="container mx-auto px-4">
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="glass-panel rounded-2xl p-8 md:p-12 border border-white/10 shadow-2xl relative overflow-hidden"
        >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-400 via-purple-500 to-cyan-400 animate-gradient-x" />
            
            <div className="grid md:grid-cols-2 gap-12">
                <div>
                    <h2 className="text-6xl font-bold text-white mb-6 tracking-tighter">
                        LET'S CONNECT
                    </h2>
                    <p className="text-gray-400 text-lg mb-8 max-w-md">
                        Ready to start your next project? I'm available for freelance work and full-time opportunities.
                    </p>
                    
                    <div className="flex gap-4 mb-8">
                        <motion.a 
                            href="https://github.com/rj25baria/"
                            target="_blank"
                            whileHover={{ y: -4, scale: 1.1 }}
                            className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-cyan-400 hover:bg-cyan-400 hover:text-black transition-all duration-300"
                        >
                            <Github size={20} />
                        </motion.a>
                        <motion.a 
                            href="https://www.linkedin.com/in/ranjan-baria-21aa70288/"
                            target="_blank"
                            whileHover={{ y: -4, scale: 1.1 }}
                            className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-cyan-400 hover:bg-cyan-400 hover:text-black transition-all duration-300"
                        >
                            <Linkedin size={20} />
                        </motion.a>
                        <motion.a 
                            href="mailto:ranjan.baria25@gmail.com"
                            whileHover={{ y: -4, scale: 1.1 }}
                            className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-cyan-400 hover:bg-cyan-400 hover:text-black transition-all duration-300"
                        >
                            <Twitter size={20} />
                        </motion.a>
                    </div>

                    <ResumeDownloadButton />
                </div>
                
                <form onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <input type="text" placeholder="Your Name" className="bg-white/5 p-4 rounded-lg border border-white/10 focus:outline-none focus:border-cyan-500 transition-colors" />
                        <input type="email" placeholder="Your Email" className="bg-white/5 p-4 rounded-lg border border-white/10 focus:outline-none focus:border-cyan-500 transition-colors" />
                    </div>
                    <textarea placeholder="Your Message" rows={5} className="w-full bg-white/5 p-4 rounded-lg border border-white/10 focus:outline-none focus:border-cyan-500 transition-colors mb-6" />
                    
                    <div className="flex justify-between items-center">
                        <button type="submit" className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-lg text-white font-bold hover:shadow-[0_0_20px_rgba(0,243,255,0.4)] transition-all">
                            Send Message
                        </button>
                        {status && <p className="text-sm text-gray-400">{status}</p>}
                    </div>
                </form>
            </div>
        </motion.div>
      </div>
    </section>
  );
}
