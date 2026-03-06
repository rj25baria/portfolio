export interface Certificate {
  id: number;
  title: string;
  organization: string;
  date: string;
  image: string;
  link: string;
}

export const certificates: Certificate[] = [
  {
    id: 1,
    title: "Investment Banking Job Simulation",
    organization: "J.P. Morgan",
    date: "2025",
    image: "/cert-jpmorgan.jpg",
    link: "#"
  },
  {
    id: 2,
    title: "Cyber Job Simulation",
    organization: "Deloitte",
    date: "2025",
    image: "/cert-deloitte.jpg",
    link: "#"
  },
  {
    id: 3,
    title: "Introduction to Python",
    organization: "Infosys",
    date: "2025",
    image: "/cert-infosys.jpg",
    link: "#"
  },
  {
    id: 4,
    title: "Diploma in IT Engineering (9.45 CGPA)",
    organization: "Parul University",
    date: "2026",
    image: "/cert-parul.jpg",
    link: "#"
  }
];
