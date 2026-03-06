"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, Sparkles, User, Bot, Circle } from "lucide-react";

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'ai';
}

export default function AIChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, text: "System Online. I am Ranjan's AI Assistant. How can I assist you in exploring his work?", sender: 'ai' }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = { id: Date.now(), text: input, sender: 'user' };
    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    // Simulate AI delay with a "thinking" state
    setTimeout(() => {
      const aiResponse = generateResponse(userMessage.text);
      setMessages(prev => [...prev, { id: Date.now() + 1, text: aiResponse, sender: 'ai' }]);
      setIsTyping(false);
    }, 1500 + Math.random() * 1000);
  };

  const generateResponse = (text: string): string => {
    const lowerText = text.toLowerCase();
    
    if (lowerText.includes("skill") || lowerText.includes("tech") || lowerText.includes("stack")) {
        return "Ranjan is proficient in React, Next.js, Three.js, and Node.js. He also has skills in UI design (Canva, Wix) and video editing, making him a versatile developer.";
    }
    if (lowerText.includes("experience") || lowerText.includes("work") || lowerText.includes("intern")) {
        return "Experience Log: Ranjan has completed internships at Elevance Skill (Full Stack), Intel Unnati (AI Developer), and Cx Next Technologies (Software Dev). He has a proven track record of delivering quality code in Agile environments.";
    }
    if (lowerText.includes("project") || lowerText.includes("build")) {
        return "Ranjan's key projects include the 'AI Student Query Solver' and this 'Cinematic 3D Portfolio'. He specializes in building immersive and intelligent web experiences.";
    }
    if (lowerText.includes("hire") || lowerText.includes("contact") || lowerText.includes("email")) {
        return "You can reach Ranjan directly via the Contact form or connect with him on LinkedIn and GitHub. He is open to innovative engineering opportunities!";
    }
    if (lowerText.includes("hello") || lowerText.includes("hi") || lowerText.includes("hey")) {
        return "Greetings. AI Assistant active. Awaiting your query.";
    }
    if (lowerText.includes("resume") || lowerText.includes("download")) {
        return "Resume ready for download! Ranjan's complete professional profile, experience, skills, and achievements are included. Click the button to get the PDF: /resume.pdf";
    }
    
    return "Query processed, but data is insufficient. However, my analysis shows Ranjan is a perfect fit for innovative engineering teams. Should I redirect you to his Contact section?";
  };

  return (
    <>
      <motion.button
        initial={{ scale: 0, rotate: -45 }}
        animate={{ scale: 1, rotate: 0 }}
        whileHover={{ scale: 1.1, boxShadow: "0 0 30px rgba(0, 243, 255, 0.6)" }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-8 right-8 z-50 p-5 rounded-full shadow-[0_0_20px_rgba(0,243,255,0.4)] transition-all duration-500 bg-gradient-to-tr from-cyan-600 to-purple-700 text-white ${isOpen ? 'opacity-0 scale-0' : 'opacity-100 scale-100'}`}
      >
        <MessageSquare size={28} />
        <motion.span 
            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-[#0b0c10]" 
        />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.8, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: 100, scale: 0.8, filter: "blur(10px)" }}
            className="fixed bottom-8 right-8 z-50 w-[350px] md:w-[400px] h-[600px] bg-[#0b0c10]/90 backdrop-blur-2xl border border-white/10 rounded-3xl shadow-[0_0_50px_rgba(0,0,0,0.8)] flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="p-6 bg-gradient-to-r from-cyan-950/40 to-purple-950/40 border-b border-white/5 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="relative">
                    <Bot size={24} className="text-cyan-400" />
                    <Circle size={8} className="absolute -top-1 -right-1 fill-green-500 text-green-500 animate-pulse" />
                </div>
                <div>
                    <h3 className="font-bold text-white tracking-tight">PORTFOLIO AI</h3>
                    <p className="text-[10px] text-cyan-400 uppercase tracking-widest font-bold">Systems Operational</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-full transition-all"
              >
                <X size={20} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
              {messages.map((msg) => (
                <motion.div 
                  initial={{ opacity: 0, x: msg.sender === 'user' ? 20 : -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  key={msg.id} 
                  className={`flex items-end gap-2 ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.sender === 'user' ? 'bg-purple-600' : 'bg-cyan-900/50 border border-cyan-500/30'}`}>
                    {msg.sender === 'user' ? <User size={14} /> : <Sparkles size={14} className="text-cyan-400" />}
                  </div>
                  <div 
                    className={`max-w-[75%] p-4 rounded-2xl text-base leading-relaxed shadow-lg ${
                      msg.sender === 'user' 
                        ? 'bg-purple-600 text-white rounded-br-none' 
                        : 'bg-white/5 text-gray-200 rounded-bl-none border border-white/10'
                    }`}
                  >
                    {msg.sender === 'ai' && msg.text.includes('/resume.pdf') ? (
                      <div className="space-y-3">
                        <p>{msg.text.split('/resume.pdf')[0].trim()}</p>
                        <a 
                          href="/resume.pdf" 
                          download="Ranjan_Baria_Resume.pdf"
                          className="inline-block px-4 py-2 bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-400 hover:to-cyan-500 text-white font-bold rounded-lg transition-all shadow-lg hover:shadow-[0_0_15px_rgba(0,243,255,0.4)]"
                        >
                          ⬇️ Download Resume PDF
                        </a>
                        <p>{msg.text.split('/resume.pdf')[1].trim()}</p>
                      </div>
                    ) : (
                      msg.text
                    )}
                  </div>
                </motion.div>
              ))}
              {isTyping && (
                <div className="flex items-end gap-2">
                  <div className="w-8 h-8 rounded-full bg-cyan-900/50 border border-cyan-500/30 flex items-center justify-center">
                    <Sparkles size={14} className="text-cyan-400" />
                  </div>
                  <div className="bg-white/5 p-4 rounded-2xl rounded-bl-none border border-white/10 flex gap-1.5 items-center">
                    <motion.span animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1, repeat: Infinity }} className="w-1.5 h-1.5 bg-cyan-400 rounded-full" />
                    <motion.span animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1, repeat: Infinity, delay: 0.2 }} className="w-1.5 h-1.5 bg-cyan-400 rounded-full" />
                    <motion.span animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1, repeat: Infinity, delay: 0.4 }} className="w-1.5 h-1.5 bg-cyan-400 rounded-full" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form onSubmit={(e) => { e.preventDefault(); handleSend(); }} className="p-6 border-t border-white/5 bg-black/20">
              <div className="relative group">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about my capabilities..."
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-base text-white focus:outline-none focus:border-cyan-500/50 focus:bg-white/10 transition-all pr-14"
                />
                <button 
                  type="submit"
                  disabled={!input.trim() || isTyping}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2.5 bg-cyan-500 rounded-xl text-white hover:bg-cyan-400 disabled:opacity-30 disabled:grayscale transition-all shadow-[0_0_15px_rgba(0,243,255,0.3)]"
                >
                  <Send size={18} />
                </button>
              </div>
              <p className="text-xs text-gray-600 text-center mt-4 uppercase tracking-[0.2em]">Quantum Encrypted Communication</p>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
