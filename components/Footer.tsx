"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Code } from "lucide-react";
import Link from "next/link";

const navLinks = [
  { name: "Home", href: "#" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Skills", href: "#skills" },
  { name: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-[#11141A] py-12 px-4 relative overflow-hidden">
      <div className="absolute inset-0 opacity-5 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat" />
      <div className="container mx-auto text-center text-gray-400">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <Link href="#" className="text-3xl font-bold tracking-tighter mb-6 inline-block">
            <span className="text-white">RANJAN</span>
            <span className="text-cyan-400">.DEV</span>
          </Link>

          <div className="flex justify-center gap-8 mb-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-base font-medium hover:text-white transition-colors uppercase tracking-widest"
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="flex justify-center gap-6 mb-8">
            <a href="https://github.com/rj25baria" target="_blank" className="p-3 bg-white/5 rounded-full hover:bg-white/10 transition-colors">
              <Github size={20} />
            </a>
            <a href="https://www.linkedin.com/in/ranjan-baria-21aa70288/" target="_blank" className="p-3 bg-white/5 rounded-full hover:bg-white/10 transition-colors">
              <Linkedin size={20} />
            </a>
            <a href="mailto:ranjan.baria25@gmail.com" className="p-3 bg-white/5 rounded-full hover:bg-white/10 transition-colors">
              <Mail size={20} />
            </a>
          </div>

          <p className="text-base">
            &copy; {new Date().getFullYear()} Ranjan Baria. All rights reserved.
          </p>
          <p className="text-sm mt-2 text-gray-500">
            Designed & Built with Next.js, Three.js, and a lot of <span className="text-red-500">&hearts;</span>.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
