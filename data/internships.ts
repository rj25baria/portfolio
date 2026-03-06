export interface Internship {
  id: number;
  company: string;
  role: string;
  duration: string;
  logo: string;
  description: string[];
  technologies: string[];
}

export const internships: Internship[] = [
  {
    id: 1,
    company: "Elevance Skill",
    role: "Full Stack Developer Intern",
    duration: "10 Jan 2026 - 10 Feb 2026",
    logo: "/elevance-logo.png",
    description: [
      "Built a Coursera-inspired learning platform using React.js and TypeScript.",
      "Developed responsive UI components and structured project architecture.",
      "Followed industry best practices and Agile workflows for rapid deployment."
    ],
    technologies: ["React.js", "TypeScript", "Tailwind CSS", "Agile"]
  },
  {
    id: 2,
    company: "Intel Unnati Industrial Training",
    role: "AI Developer Intern",
    duration: "20 May 2025 - 12 Jul 2025",
    logo: "/intel-logo.png",
    description: [
      "Developed an AI-powered learning assistant chatbot.",
      "Implemented quiz generation, voice input, and real-time feedback systems.",
      "Managed backend logic and data storage using Python and MySQL."
    ],
    technologies: ["HTML", "CSS", "JavaScript", "Python", "MySQL"]
  },
  {
    id: 3,
    company: "Cx Next Technologies",
    role: "Software Development Intern",
    duration: "1 May 2025 - 31 May 2025",
    logo: "/cxnext-logo.png",
    description: [
      "Started building an e-commerce application project.",
      "Learned and applied frontend (HTML, CSS, JS) and backend (Python) skills.",
      "Performed debugging and troubleshooting tasks to ensure code quality."
    ],
    technologies: ["HTML", "CSS", "JavaScript", "Python"]
  }
];
