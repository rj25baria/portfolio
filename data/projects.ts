export interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  link: string;
  github: string;
  status: 'Live' | 'In Progress' | 'Production';
  category: 'Web App' | 'AI Project' | 'E-commerce' | 'Academic' | 'Hackathon' | 'Internship';
  image: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "Mr. Pathfinder - AI Career Roadmap",
    description: "Built during the SnowStorm Hackathon (Tech4Hack), this platform generates personalized, actionable career roadmaps and tracks internship readiness.",
    technologies: ["React", "AI Integration", "Tailwind CSS", "Roadmap Generation"],
    link: "https://mr-pathfindergit.vercel.app/",
    github: "https://github.com/rj25baria/mr.pathfindergit.git",
    status: "Live",
    category: "Hackathon",
    image: "/mr.pathfinder.png" 
  },
  {
    id: 2,
    title: "Coursera Inspired Platform",
    description: "A full-scale learning platform built during my internship at Elevance Skill, focusing on responsive UI and scalable architecture.",
    technologies: ["React.js", "TypeScript", "Tailwind CSS", "Agile"],
    link: "https://coursera-clone1.vercel.app/",
    github: "https://github.com/rj25baria/coursera_clone1.git",
    status: "Live",
    category: "Internship",
    image: "/coursera.png"
  },
  {
    id: 3,
    title: "Educator AI Chatbot",
    description: "An AI-powered interactive learning assistant with quiz generation, voice input, and real-time feedback developed during Intel Unnati training.",
    technologies: ["HTML", "CSS", "Python", "MySQL", "AI"],
    link: "https://githubbox.com/rj25baria/Educator_AI",
    github: "https://github.com/rj25baria/Educator_AI.git",
    status: "Production",
    category: "AI Project",
    image: "/ai_chatbot.png"
  },
  {
    id: 4,
    title: "Artistic Creation E-commerce",
    description: "A modern, responsive handicraft e-commerce website showcasing artisan products with a premium UI/UX design.",
    technologies: ["HTML", "CSS", "JavaScript", "Bootstrap", "UI/UX"],
    link: "https://githubbox.com/rj25baria/artistic_creation",
    github: "https://github.com/rj25baria/artistic_creation.git",
    status: "In Progress",
    category: "E-commerce",
    image: "/artistic_creation.png"
  },
  {
    id: 5,
    title: "Web-Based Music Player",
    description: "A fully functional audio streaming interface with play/pause, next/previous, and volume control capabilities.",
    technologies: ["HTML", "CSS", "JavaScript"],
    link: "https://githubbox.com/rj25baria/music_player1",
    github: "https://github.com/rj25baria/music_player1",
    status: "Live",
    category: "Web App",
    image: "/music player.png"
  }
];
