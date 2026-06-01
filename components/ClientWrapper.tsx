"use client";

import { useState, useEffect } from "react";
import SmoothScroll from "./SmoothScroll";
import CustomCursor from "./CustomCursor";
import Loader from "./Loader";
import Navbar from "./Navbar";
import AIChat from "./AIChat";
import { AnimatePresence } from "framer-motion";

export default function ClientWrapper({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Disable scroll when loading
    if (loading) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = 'auto';
    }

    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, [loading]);

  return (
    <SmoothScroll>
      <CustomCursor />
      <Navbar />
      
      <AnimatePresence mode="wait">
        {loading && <Loader key="loader" />}
      </AnimatePresence>
      
      <main className="relative z-10">
        {children}
      </main>
      
      {!loading && <AIChat />}
    </SmoothScroll>
  );
}
