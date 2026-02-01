
import React from 'react';
import { Project, Experience, Skill } from './types';

export const PERSONAL_INFO = {
  name: "Shivani M",
  title: "Computer & Communication Engineering Student",
  bio: "Hello! I'm Shivani, a passionate creative mind exploring the intersection of development and design. My journey began with a simple curiosity about how things work on the web, which quickly evolved into a deep-seated love for building digital experiences.",
  location: "San Francisco, CA",
  email: "shivanidharsika@gmail.com",
  phone: "9943529287",
  socials: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com"
  }
};

export const PROJECTS: Project[] = [
  {
    id: "1",
    title: "Quantum Nexus",
    description: "A decentralized visualization platform for real-time blockchain telemetry and network health monitoring.",
    image: "https://picsum.photos/seed/quant/800/450",
    tech: ["React", "TypeScript", "D3.js", "Solidity"],
    featured: true,
    link: "#"
  },
  {
    id: "2",
    title: "Lumina AI",
    description: "AI-driven image processing pipeline that enhances low-light photography using generative adversarial networks.",
    image: "https://picsum.photos/seed/lumina/800/450",
    tech: ["Python", "TensorFlow", "Next.js", "AWS"],
    featured: true,
    link: "#"
  },
  {
    id: "3",
    title: "Nebula UI",
    description: "A high-performance design system and component library built for rapid prototyping and scale.",
    image: "https://picsum.photos/seed/nebula/800/450",
    tech: ["React", "Tailwind", "Framer Motion", "Storybook"],
    featured: false,
    link: "#"
  },
  {
    id: "4",
    title: "Vortex Sync",
    description: "Real-time collaborative workspace for distributed engineering teams with integrated audio spatialization.",
    image: "https://picsum.photos/seed/vortex/800/450",
    tech: ["WebRTC", "Socket.io", "Node.js", "Redis"],
    featured: false,
    link: "#"
  }
];

export const EXPERIENCES: Experience[] = [
  {
    id: "e1",
    role: "B.Tech Computer and Communication Engineering",
    company: "Sri Manakula Vinayagar Engineering College",
    period: "2025 - 2029 (Expected)",
    description: [
      "Specializing in Software Development and Core CS fundamentals.",
      "Active member of technical clubs and participating in campus coding initiatives."
    ]
  }
];

export const SKILLS: Skill[] = [
  { name: "React", category: "frontend", level: 95 },
  { name: "TypeScript", category: "frontend", level: 90 },
  { name: "Node.js", category: "backend", level: 85 },
  { name: "Next.js", category: "frontend", level: 92 },
  { name: "Tailwind CSS", category: "frontend", level: 98 },
  { name: "PostgreSQL", category: "backend", level: 80 },
  { name: "AWS", category: "tools", level: 75 },
  { name: "Docker", category: "tools", level: 82 }
];
