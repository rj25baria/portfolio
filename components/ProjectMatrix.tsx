"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projects } from "@/data/projects";
import { ExternalLink, Github, Layers, Code, Bot, ShoppingCart, BookOpen } from "lucide-react";
import Image from "next/image";

const categories = [
  { name: "All", icon: <Layers /> },
  { name: "AI Project", icon: <Bot /> },
  { name: "Web App", icon: <Code /> },
  { name: "Internship", icon: <BookOpen /> },
  { name: "Hackathon", icon: <Code /> },
  { name: "E-commerce", icon: <ShoppingCart /> },
];

export default function ProjectMatrix() {
  const [filter, setFilter] = useState("All");

  const filteredProjects = projects.filter((p) =>
    filter === "All" ? true : p.category === filter
  );

  return (
    <section id="projects" className="min-h-screen py-20 px-4 bg-[#0b0c10] relative">
      <div className="container mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-600 mb-4 tracking-tighter">
            PROJECT MATRIX
          </h2>

          <p className="text-gray-400 text-xl max-w-2xl mx-auto">
            A comprehensive showcase of my technical capabilities across various domains.
          </p>
        </motion.div>

        {/* Category Filters */}
        <div className="flex justify-center gap-4 mb-12 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat.name}
              onClick={() => setFilter(cat.name)}
              className={`px-6 py-2 rounded-full text-base font-semibold transition-all duration-300 flex items-center gap-2 border ${
                filter === cat.name
                  ? "bg-cyan-500 text-white border-cyan-500 shadow-[0_0_20px_rgba(0,243,255,0.3)]"
                  : "bg-white/5 text-gray-300 border-white/10 hover:bg-white/10 hover:text-white"
              }`}
            >
              {cat.icon}
              {cat.name}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          <AnimatePresence>

            {filteredProjects.map((project) => (

              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.8, y: 50 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: -50 }}
                transition={{ duration: 0.5, type: "spring" }}
                className="glass-panel rounded-2xl overflow-hidden group relative border border-white/10 hover:border-cyan-500/50 transition-all"
              >

                {/* Project Image */}
                <div className="h-48 relative overflow-hidden">

                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                    sizes="(max-width:768px)100vw,(max-width:1200px)50vw,33vw"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                  <span className="absolute top-4 right-4 px-3 py-1 bg-black/50 rounded-full text-xs font-bold text-white backdrop-blur-sm">
                    {project.category}
                  </span>

                </div>

                {/* Content */}
                <div className="p-6">

                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-gray-400 text-sm mb-4 h-16 line-clamp-3">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-6">

                    {project.technologies.slice(0, 4).map((tech) => (

                      <span
                        key={tech}
                        className="px-3 py-1 bg-cyan-950/50 border border-cyan-800/30 rounded-full text-xs text-cyan-300"
                      >
                        {tech}
                      </span>

                    ))}

                  </div>

                  {/* Buttons */}
                  <div className="flex gap-4">

                    <a
                      href={project.github}
                      target="_blank"
                      className="flex-1 flex items-center justify-center gap-2 py-3 bg-white/5 border border-white/10 rounded-lg text-white hover:bg-white/10 transition-all font-semibold text-sm"
                    >
                      <Github size={16} />
                      GitHub
                    </a>

                    <a
                      href={project.link}
                      target="_blank"
                      className="flex-1 flex items-center justify-center gap-2 py-3 bg-cyan-500 rounded-lg text-white hover:bg-cyan-400 transition-all font-bold text-sm shadow-[0_0_15px_rgba(0,243,255,0.3)]"
                    >
                      <ExternalLink size={16} />
                      Live Demo
                    </a>

                  </div>

                </div>

              </motion.div>

            ))}

          </AnimatePresence>

        </motion.div>

      </div>
    </section>
  );
}