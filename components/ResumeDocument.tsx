"use client";

import React from 'react';
import { Document, Page, Text, View, StyleSheet, Font, Link } from '@react-pdf/renderer';

// Register fonts
Font.register({
  family: 'Inter',
  fonts: [
    { src: 'https://fonts.gstatic.com/s/inter/v12/UcC73FwrK3iLTeHuS_fvQtMwCp50KnMa1ZL7.woff2', fontWeight: 400 },
    { src: 'https://fonts.gstatic.com/s/inter/v12/UcC73FwrK3iLTeHuS_fvQtMwCp50KnMa1ZL7.woff2', fontWeight: 600 },
    { src: 'https://fonts.gstatic.com/s/inter/v12/UcC73FwrK3iLTeHuS_fvQtMwCp50KnMa1ZL7.woff2', fontWeight: 700 },
  ]
});

const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontFamily: 'Inter',
    fontSize: 11,
    color: '#333',
    backgroundColor: '#FFFFFF'
  },
  header: {
    textAlign: 'center',
    marginBottom: 20,
  },
  name: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  title: {
    fontSize: 14,
    color: '#555',
  },
  contactInfo: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 15,
    marginTop: 8,
    fontSize: 10,
  },
  link: {
    color: '#007BFF',
    textDecoration: 'none',
  },
  section: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    borderBottom: '1px solid #EEE',
    paddingBottom: 4,
    textTransform: 'uppercase',
  },
  entry: {
    marginBottom: 12,
  },
  entryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  entryTitle: {
    fontSize: 13,
    fontWeight: 'bold',
  },
  entryDate: {
    fontSize: 11,
    color: '#555',
  },
  entrySubtitle: {
    fontSize: 12,
    fontStyle: 'italic',
    color: '#444',
    marginBottom: 4,
  },
  bullet: {
    marginLeft: 10,
    marginBottom: 2,
  },
  skillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  skill: {
    backgroundColor: '#F0F0F0',
    padding: '4px 8px',
    borderRadius: 4,
  }
});

const resumeData = {
    name: "Ranjan Baria",
    title: "Frontend Developer | React & Next.js Engineer | AI Enthusiast",
    email: "ranjan.baria25@gmail.com",
    github: "https://github.com/rj25baria",
    linkedin: "https://www.linkedin.com/in/ranjan-baria-21aa70288/",
    summary: "A web development professional applying skills in frontend technologies to create user-friendly, responsive websites and applications, while learning new technologies and contributing to the success of the development team.",
    experience: [
        { company: "Elevance Skill", role: "Full Stack Developer Intern", duration: "Jan 2026 - Feb 2026", description: ["Built a Coursera-inspired learning platform using React.js and TypeScript.", "Developed responsive UI components and structured project architecture.", "Followed industry best practices and Agile workflows."] },
        { company: "Intel Unnati Industrial Training", role: "AI Developer Intern", duration: "May 2025 - Jul 2025", description: ["Developed an AI-powered learning assistant chatbot with quiz generation and real-time feedback.", "Managed backend logic and data storage using Python and MySQL."] },
        { company: "Cx Next Technologies", role: "Software Development Intern", duration: "May 2025 - May 2025", description: ["Started building an e-commerce application, learning frontend (HTML, CSS, JS) and backend (Python) skills.", "Performed debugging and troubleshooting tasks."] }
    ],
    projects: [
        { name: "Mr. Pathfinder - AI Career Roadmap", technologies: "React, AI Integration, Tailwind CSS", description: "Generates personalized career roadmaps and tracks internship readiness. (Hackathon Winner)" },
        { name: "Artistic Creation E-commerce", technologies: "HTML, CSS, JavaScript, Bootstrap", description: "A modern, responsive handicraft e-commerce website with a premium UI/UX design." },
    ],
    education: {
        degree: "Diploma in IT Engineering",
        university: "Parul University",
        cgpa: "9.45 CGPA"
    },
    skills: ["React", "Next.js", "TypeScript", "Python", "JavaScript", "HTML", "CSS", "Tailwind CSS", "MySQL", "AI Chatbot Dev", "Canva"],
    achievements: [
        "Investment Banking Job Simulation - J.P. Morgan",
        "Cyber Job Simulation - Deloitte",
        "Introduction to Python - Infosys"
    ]
};

export const ResumeDocument = () => (
  <Document>
    <Page style={styles.page}>
      <View style={styles.header}>
        <Text style={styles.name}>{resumeData.name}</Text>
        <Text style={styles.title}>{resumeData.title}</Text>
        <View style={styles.contactInfo}>
          <Link style={styles.link} src={`mailto:${resumeData.email}`}>{resumeData.email}</Link>
          <Text>|</Text>
          <Link style={styles.link} src={resumeData.linkedin}>LinkedIn</Link>
          <Text>|</Text>
          <Link style={styles.link} src={resumeData.github}>GitHub</Link>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Summary</Text>
        <Text>{resumeData.summary}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Professional Experience</Text>
        {resumeData.experience.map(exp => (
          <View key={exp.company} style={styles.entry}>
            <View style={styles.entryHeader}>
              <Text style={styles.entryTitle}>{exp.company}</Text>
              <Text style={styles.entryDate}>{exp.duration}</Text>
            </View>
            <Text style={styles.entrySubtitle}>{exp.role}</Text>
            {exp.description.map(item => <Text key={item} style={styles.bullet}>• {item}</Text>)}
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Key Projects</Text>
        {resumeData.projects.map(proj => (
          <View key={proj.name} style={styles.entry}>
            <Text style={styles.entryTitle}>{proj.name}</Text>
            <Text style={styles.entrySubtitle}>{proj.technologies}</Text>
            <Text>{proj.description}</Text>
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Education</Text>
        <View style={styles.entry}>
            <Text style={styles.entryTitle}>{resumeData.education.degree}</Text>
            <Text>{resumeData.education.university} - {resumeData.education.cgpa}</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Core Skills</Text>
        <View style={styles.skillsContainer}>
            {resumeData.skills.map(skill => <Text key={skill} style={styles.skill}>{skill}</Text>)}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Achievements & Certifications</Text>
        {resumeData.achievements.map(ach => <Text key={ach} style={styles.bullet}>• {ach}</Text>)}
      </View>

    </Page>
  </Document>
);
