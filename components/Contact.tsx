"use client";

import { motion } from "framer-motion";
import { Send, Github, Linkedin, Twitter, Download } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission logic here
    console.log(formState);
    alert("Message sent! (Simulation)");
  };

  return (
    <section id="contact" className="min-h-screen py-20 bg-[#0b0c10] flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-cyan-900/20 via-transparent to-transparent pointer-events-none" />
      
      <div className="container mx-auto px-4 max-w-4xl relative z-10">
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="glass-panel rounded-2xl p-8 md:p-12 border border-white/10 shadow-2xl relative overflow-hidden"
        >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-400 via-purple-500 to-cyan-400 animate-gradient-x" />
            
            <div className="grid md:grid-cols-2 gap-12">
                <div>
                    <h2 className="text-4xl font-bold text-white mb-6">
                        LET'S CONNECT
                    </h2>
                    <p className="text-gray-400 mb-8">
                        Ready to start your next project? I'm available for freelance work and full-time opportunities.
                    </p>
                    
                    <div className="flex gap-4 mb-8">
                        {[Github, Linkedin, Twitter].map((Icon, i) => (
                            <motion.a
                                key={i}
                                href="#"
                                whileHover={{ scale: 1.1, rotate: 5 }}
                                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-cyan-400 hover:bg-cyan-400 hover:text-black transition-all duration-300"
                            >
                                <Icon size={20} />
                            </motion.a>
                        ))}
                    </div>
                    
                    <a 
                        href="/Resume_24_02_2026_10_35_42_am.pdf" 
                        target="_blank"
                        className="inline-flex items-center gap-2 text-white border-b border-purple-500 pb-1 hover:text-purple-400 transition-colors"
                    >
                        <Download size={16} />
                        Download Resume
                    </a>
                </div>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="relative group">
                        <input 
                            type="text" 
                            placeholder=" "
                            required
                            className="w-full bg-transparent border-b border-gray-700 py-2 text-white focus:outline-none focus:border-cyan-400 transition-colors peer"
                            value={formState.name}
                            onChange={(e) => setFormState({...formState, name: e.target.value})}
                        />
                        <label className="absolute left-0 top-2 text-gray-500 text-sm transition-all peer-focus:-top-4 peer-focus:text-cyan-400 peer-focus:text-xs peer-placeholder-shown:top-2 peer-placeholder-shown:text-sm peer-valid:-top-4 peer-valid:text-xs peer-valid:text-cyan-400 pointer-events-none">
                            Name
                        </label>
                    </div>
                    
                    <div className="relative group">
                        <input 
                            type="email" 
                            placeholder=" "
                            required
                            className="w-full bg-transparent border-b border-gray-700 py-2 text-white focus:outline-none focus:border-cyan-400 transition-colors peer"
                            value={formState.email}
                            onChange={(e) => setFormState({...formState, email: e.target.value})}
                        />
                        <label className="absolute left-0 top-2 text-gray-500 text-sm transition-all peer-focus:-top-4 peer-focus:text-cyan-400 peer-focus:text-xs peer-placeholder-shown:top-2 peer-placeholder-shown:text-sm peer-valid:-top-4 peer-valid:text-xs peer-valid:text-cyan-400 pointer-events-none">
                            Email
                        </label>
                    </div>
                    
                    <div className="relative group">
                        <textarea 
                            rows={4}
                            placeholder=" "
                            required
                            className="w-full bg-transparent border-b border-gray-700 py-2 text-white focus:outline-none focus:border-cyan-400 transition-colors peer resize-none"
                            value={formState.message}
                            onChange={(e) => setFormState({...formState, message: e.target.value})}
                        />
                        <label className="absolute left-0 top-2 text-gray-500 text-sm transition-all peer-focus:-top-4 peer-focus:text-cyan-400 peer-focus:text-xs peer-placeholder-shown:top-2 peer-placeholder-shown:text-sm peer-valid:-top-4 peer-valid:text-xs peer-valid:text-cyan-400 pointer-events-none">
                            Message
                        </label>
                    </div>
                    
                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        className="w-full py-3 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-lg text-white font-bold flex items-center justify-center gap-2 hover:shadow-[0_0_20px_rgba(0,243,255,0.3)] transition-shadow"
                    >
                        <Send size={18} />
                        Send Message
                    </motion.button>
                </form>
            </div>
        </motion.div>
      </div>
    </section>
  );
}
