"use client";

import { motion } from "framer-motion";
import { 
    Code2, 
    Palette, 
    Video, 
    Globe, 
    Layers, 
    Smartphone, 
    Cpu, 
    Search,
    Database,
    FileJson,
    MessageSquare,
    Terminal
} from "lucide-react";

interface Skill {
  name: string;
  percentage: number;
  icon: React.ReactNode;
}

const skills: Skill[] = [
  { name: "React / Next.js", percentage: 85, icon: <Cpu className="text-cyan-400" /> },
  { name: "TypeScript", percentage: 80, icon: <FileJson className="text-blue-400" /> },
  { name: "Python", percentage: 75, icon: <Terminal className="text-yellow-400" /> },
  { name: "Tailwind CSS", percentage: 90, icon: <Palette className="text-cyan-300" /> },
  { name: "JavaScript", percentage: 80, icon: <Layers className="text-yellow-400" /> },
  { name: "HTML / CSS", percentage: 95, icon: <Code2 className="text-orange-500" /> },
  { name: "MySQL", percentage: 70, icon: <Database className="text-blue-500" /> },
  { name: "AI Chatbot Dev", percentage: 85, icon: <MessageSquare className="text-purple-400" /> },
  { name: "Canva Editing", percentage: 70, icon: <Palette className="text-cyan-400" /> },
  { name: "Responsive Design", percentage: 90, icon: <Smartphone className="text-white" /> },
];

export default function SkillSet() {
  return (
    <section id="skills" className="min-h-screen py-20 px-4 flex flex-col items-center justify-center bg-[#0b0c10] relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-900/10 rounded-full blur-[120px] pointer-events-none" />
      
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-4xl glass-panel rounded-[2rem] p-10 md:p-16 border border-white/10 relative z-10"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-center text-white mb-16 tracking-tight uppercase">
          Skill Set
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-10">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="flex justify-between items-center mb-3">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 border border-white/10 group-hover:border-cyan-500/50 shadow-lg">
                    {skill.icon}
                  </div>
                  <span className="text-white font-medium text-xl tracking-wide group-hover:text-cyan-400 transition-colors">
                    {skill.name}
                  </span>
                </div>
                <span className="text-gray-400 text-base font-mono">{skill.percentage}%</span>
              </div>
              
              <div className="w-full h-2.5 bg-white/5 rounded-full overflow-hidden border border-white/5 shadow-inner">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.percentage}%` }}
                  transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
                  className="h-full bg-gradient-to-r from-cyan-500 to-purple-600 relative"
                >
                  <div className="absolute top-0 right-0 w-4 h-full bg-white/20 blur-sm animate-pulse" />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
