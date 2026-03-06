export interface Certificate {
  id: number;
  title: string;
  organization: string;
  date: string;
  image: string;
  link: string;
  description: string;
}

export const certificates: Certificate[] = [
  {
    id: 1,
    title: "Investment Banking Job Simulation",
    organization: "J.P. Morgan",
    date: "2025",
    image: "/j.p.png",
    link: "/jp%20morgan.pdf",
    description: "Completed investment banking simulation covering financial analysis, valuations, and deal structuring."
  },
  {
    id: 2,
    title: "Cyber Job Simulation",
    organization: "Deloitte",
    date: "2025",
    image: "/deloitte.png",
    link: "/deloitte.pdf",
    description: "Completed cybersecurity job simulation covering threat assessment, incident response, and security protocols."
  },
  {
    id: 3,
    title: "Introduction to Data Science",
    organization: "Cisco Networking Academy",
    date: "2025",
    image: "/cisco.png",
    link: "/infosys_certificate.pdf",
    description: "Completed data science course covering syntax, data structures, and object-oriented concepts."
  },
  {
    id: 4,
    title: "AWS Solutions Architecture job simulation",
    organization: "AWS",
    date: "2025",
    image: "/aws.png",
    link: "/aws.pdf",
    description: "Completed AWS course with focus on software development, database management, and web technologies."
  },
  {
    id: 5,
    title: "Python Certificate",
    organization: "Udemy",
    date: "2025",
    image: "/udemy.png",
    link: "/udemy.pdf",
    description: "Professional development through Udemy courses in modern python development and programming technologies."
  },
   {
    id: 6,
    title: "goldman sachs operations job simulation",
    organization: "Goldman Sachs",
    date: "2025",
    image: "/gs.png",
    link: "/goldman%20sachs.pdf",
    description: "Completed operations job simulation covering trading, risk management, and client services."
  }
];
