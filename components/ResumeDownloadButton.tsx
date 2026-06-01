"use client";

import React from 'react';
import { Download } from 'lucide-react';

const ResumeDownloadButton = ({ isPrimary = false }) => {
  const primaryClassName = "px-8 py-3 rounded-full bg-purple-600 text-white hover:bg-purple-700 hover:shadow-[0_0_20px_rgba(189,0,255,0.5)] transition-all duration-300 uppercase tracking-widest text-base font-semibold flex items-center gap-2 w-fit";
  const secondaryClassName = "inline-flex items-center gap-2 text-white border-b border-purple-500 pb-1 hover:text-purple-400 transition-colors text-base";

  return (
    <a 
      href="/resume.pdf" 
      target="_blank"
      rel="noopener noreferrer"
      className={isPrimary ? primaryClassName : secondaryClassName}
    >
      <Download size={18} />
      Download Resume
    </a>
  );
};

export default ResumeDownloadButton;
