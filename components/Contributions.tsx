"use client";

import { motion } from "framer-motion";
import { Github, GitCommit, Star, GitFork, Code } from "lucide-react";

const contributions = {
  total: 350, // Example data
  repositories: [
    { name: "mr.pathfindergit", stars: 25, forks: 10 },
    { name: "coursera_clone1", stars: 15, forks: 5 },
    { name: "Educator_AI", stars: 30, forks: 12 },
    { name: "portfolio", stars: 50, forks: 20 },
  ]
};

export default function Contributions() {
  return (
    <section id="contributions" className="py-20 bg-[#0b0c10] relative">
      <div className="container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-600 mb-4 tracking-tighter">
            CODE & CONTRIBUTIONS
          </h2>
          <p className="text-gray-400 text-xl max-w-2xl mx-auto">
            A snapshot of my dedication to open-source and continuous development.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto"
        >
          <div className="glass-panel p-8 rounded-2xl border border-white/10 text-center">
            <GitCommit className="mx-auto text-cyan-400 mb-4" size={40} />
            <h3 className="text-5xl font-bold text-white">{contributions.total}+</h3>
            <p className="text-gray-400 mt-2">Total Contributions</p>
          </div>
          
          <div className="md:col-span-2 glass-panel p-8 rounded-2xl border border-white/10">
            <h3 className="text-2xl font-bold text-white mb-6 text-left">Featured Repositories</h3>
            <div className="space-y-4">
              {contributions.repositories.map((repo, i) => (
                <motion.a 
                  key={repo.name}
                  href={`https://github.com/rj25baria/${repo.name}`}
                  target="_blank"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.1 + 0.4 }}
                  className="flex items-center justify-between p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors border border-white/10"
                >
                  <div className="flex items-center gap-4">
                    <Code size={20} className="text-purple-400" />
                    <span className="font-semibold text-white">{repo.name}</span>
                  </div>
                  <div className="flex items-center gap-6 text-base">
                    <div className="flex items-center gap-2 text-gray-400">
                      <Star size={16} />
                      <span>{repo.stars}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-400">
                      <GitFork size={16} />
                      <span>{repo.forks}</span>
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.a 
          href="https://github.com/rj25baria"
          target="_blank"
          whileHover={{ scale: 1.05 }}
          className="mt-12 inline-block px-8 py-4 bg-gradient-to-r from-purple-600 to-cyan-500 rounded-full text-white font-bold text-xl shadow-[0_0_20px_rgba(189,0,255,0.4)] transition-all"
        >
          <div className="flex items-center gap-3">
            <Github />
            View My GitHub Profile
          </div>
        </motion.a>
      </div>
    </section>
  );
}
