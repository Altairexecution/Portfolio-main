// ============================================================
// portfolioData.js — Centralized configuration for Prateek Dubey's Portfolio
// ============================================================

export const personalInfo = {
  name: "Prateek Dubey",
  firstName: "Prateek",
  brandName: "Prateek Dubey",
  title: "Software Engineer",
  location: "Indore, Madhya Pradesh, India",
  phone: "",
  emails: {
    primary: "",
    secondary: "",
  },
  summary:
    "Software Engineer at Precisely with professional experience across Java development, spec-driven software development, business intelligence, operations coordination, and product-focused engineering. Sincere team worker with strong time management, punctuality, leadership, and a positive outcome-driven approach.",
  resumeUrl: "/Resume.pdf",
};

export const socialLinks = {
  github: "https://github.com/PrateekDubey55",
  linkedin: "https://www.linkedin.com/in/prateekdubey30",
  instagram: "",
};

export const heroContent = {
  greeting: "Hi, I'm Prateek Dubey",
  titleHighlight: "Software Engineer",
  subtitle:
    "I build reliable software with Java development, spec-driven engineering, clean execution, and strong ownership.",
  ctaPrimary: { text: "View My Work", href: "#projects" },
  ctaSecondary: {
    text: "Contact Me",
    href: "#contact",
  },
  ctaResume: { text: "Download Resume", href: "/Resume.pdf" },
};

export const aboutContent = {
  heading: "Hello!",
  bio: `Hi, my name is <span class="text-black text-xl font-black mx-1 tracking-wide uppercase">Prateek Dubey</span>, a software engineer based in Indore, India. I focus on dependable Java development, spec-driven software delivery, team collaboration, and building with a disciplined, outcome-oriented mindset.`,
  techStack: ["Java", "Spec-Driven Development", "Software Engineering"],
};

export const skillsContent = {
  badge: "My Process",
  heading: "Here's how I turn requirements into dependable software",
  description:
    "I work from clear specifications, disciplined implementation, careful validation, and collaborative delivery.",
  cards: [
    {
      number: "01",
      title: "Understand",
      text: "I start by clarifying requirements, constraints, expected outcomes, and the business context behind the feature.",
    },
    {
      number: "02",
      title: "Specify",
      text: "I translate the goal into structured specifications, acceptance criteria, and a practical implementation path.",
    },
    {
      number: "03",
      title: "Develop",
      text: "I build clean, maintainable software with attention to correctness, readability, and long-term reliability.",
    },
    {
      number: "04",
      title: "Validate",
      text: "I test, review, refine, and coordinate delivery so the final result is stable and useful in production.",
    },
  ],
  endText: "Delivered!",
};

export const technicalSkills = {
  categories: [
    {
      title: "Core Strengths",
      skills: [
        { name: "Java Development", level: 92 },
        { name: "Software Engineering", level: 88 },
        { name: "Spec-Driven Development", level: 90 },
      ],
    },
    {
      title: "Programming",
      skills: [
        { name: "Java", level: 92 },
        { name: "Python", level: 78 },
        { name: "JavaScript", level: 72 },
      ],
    },
    {
      title: "Web & Apps",
      skills: [
        { name: "Django", level: 78 },
        { name: "Android", level: 76 },
        { name: "Java Swing", level: 82 },
      ],
    },
    {
      title: "Data & BI",
      skills: [
        { name: "Business Intelligence", level: 82 },
        { name: "SQLite", level: 75 },
        { name: "Data Workflows", level: 78 },
      ],
    },
    {
      title: "Professional Skills",
      skills: [
        { name: "Time Management", level: 92 },
        { name: "Team Collaboration", level: 90 },
        { name: "Leadership", level: 84 },
      ],
    },
    {
      title: "Tools & Practices",
      skills: [
        { name: "Git & GitHub", level: 82 },
        { name: "Requirement Analysis", level: 88 },
        { name: "Quality Delivery", level: 86 },
      ],
    },
  ],
};

export const contentCreation = {
  badge: "Engineering Focus",
  heading: "Reliable Software, Built With Ownership",
  description: "My work blends technical execution, clear communication, punctual delivery, and practical problem-solving.",
  categories: [
    {
      title: "Java Development",
      description: "Building maintainable applications with structured logic, dependable flows, and clean implementation.",
      stats: "Core Skill",
      icon: "☕",
    },
    {
      title: "Spec-Driven Software",
      description: "Turning requirements into implementation-ready details, acceptance criteria, and working software.",
      stats: "Delivery Style",
      icon: "📋",
    },
    {
      title: "BI & Data Exposure",
      description: "Experience with business intelligence internships, data workflows, and information-driven thinking.",
      stats: "Experience",
      icon: "📊",
    },
    {
      title: "Team Coordination",
      description: "Operations and coordination experience with a sincere, punctual, team-first approach.",
      stats: "Leadership",
      icon: "🤝",
    },
  ],
};

export const leadershipList = [
  {
    title: "SUAS-IC",
    description: "Coordinated operations at Symbiosis University of Applied Sciences, supporting planning, communication, and execution across activities.",
    role: "Operations Coordinator",
    badge: "Coordination",
  },
  {
    title: "Team Leadership & Delivery",
    description: "Resume highlights sincere teamwork, punctuality, time management, and the drive to become an effective group leader.",
    role: "Team Worker",
    badge: "Leadership",
  },
  {
    title: "Professional Engineering Teams",
    description: "Worked across product and engineering environments including Precisely, Rakuten Symphony, Rupyz, NxDT, and iCreate.",
    role: "Software Professional",
    badge: "Experience",
  },
];

export const internshipsList = [
  {
    organization: "Precisely",
    role: "Software Engineer",
    duration: "November 2023 - Present",
    skills: ["Java Development", "Software Engineering", "Product Delivery", "Team Collaboration"],
    tech: ["Java", "Software Engineering", "Spec-Driven Development"],
    type: "Full-time",
  },
  {
    organization: "Rakuten Symphony",
    role: "Associate Software Engineer",
    duration: "July 2021 - November 2023",
    skills: ["Application Development", "Engineering Delivery", "Problem Solving", "Professional Collaboration"],
    tech: ["Java", "Software Development", "Engineering Practices"],
    type: "Full-time",
  },
  {
    organization: "Rupyz",
    role: "Intern",
    duration: "February 2021 - June 2021",
    skills: ["Software Exposure", "Team Work", "Feature Support", "Professional Learning"],
    tech: ["Software Development", "Business Applications"],
    type: "Internship",
  },
  {
    organization: "NxDT",
    role: "Business Intelligence Intern",
    duration: "June 2020 - February 2021",
    skills: ["Business Intelligence", "Data Understanding", "Reporting", "Analysis"],
    tech: ["BI Tools", "Data Workflows", "Analytics"],
    type: "Internship",
  },
  {
    organization: "iCreate",
    role: "Intern",
    duration: "May 2019 - July 2019",
    skills: ["Entrepreneurship Exposure", "Technology Projects", "Professional Learning"],
    tech: ["Technology", "Innovation", "Startup Ecosystem"],
    type: "Internship",
  },
];

export const softSkillsList = [
  { name: "Team Work", icon: "🤝", desc: "Sincere team worker with a collaborative and dependable approach." },
  { name: "Time Management", icon: "⏱️", desc: "Focused on planning, punctuality, and steady execution." },
  { name: "Punctuality", icon: "📍", desc: "Respects timelines and values disciplined delivery." },
  { name: "Leadership", icon: "👑", desc: "Striving to be an effective group leader with a positive approach." },
  { name: "Problem Solving", icon: "🧩", desc: "Breaks software problems into clear, workable steps." },
  { name: "Ownership", icon: "✅", desc: "Dedicated to positive outcomes and responsible execution." },
  { name: "Communication", icon: "💬", desc: "Works clearly with teams and stakeholders." },
  { name: "Adaptability", icon: "🌟", desc: "Experience across software engineering, BI, operations, and internships." },
];

export const projects = [
  {
    id: "birthday-wish-app",
    number: "01",
    badge: "Java Desktop App",
    title: "Birthday Wish App",
    description:
      "A desktop application for managing contacts, adding birthdays, sending personalized wishes, and sending mail through Gmail. Built for a simple, practical workflow around reminders and birthday communication.",
    techTags: ["Java", "Java Swing", "Gmail", "Desktop App"],
    image: "birthday-wish-app.png",
    links: { github: null, demo: null },
    isFlagship: true,
  },
  {
    id: "django-crud",
    number: "02",
    badge: "Python Web App",
    title: "Django CRUD",
    description:
      "A CRUD web application for creating, reading, updating, and deleting item records through a responsive dashboard interface. Built with Django, Python, and SQLite.",
    techTags: ["Python", "Django", "SQLite", "CRUD", "Responsive UI"],
    image: "django-crud.png",
    links: { github: null, demo: null },
    isFlagship: false,
  },
  {
    id: "faculty-timeslot",
    number: "03",
    badge: "Android App",
    title: "Faculty TimeSlot",
    description:
      "A student-centric Android app for viewing faculty availability, lecture slots, lab sessions, and scheduled meetings in a clean mobile interface.",
    techTags: ["Java", "Android", "Mobile App", "Scheduling"],
    image: "faculty-timeslot.png",
    links: { github: null, demo: null },
    isFlagship: false,
  },
];

export const certificates = {
  featured: [
    { name: "Technical Specialist Career Fit Achievement", issuer: "IBM / MyInnerGenius", icon: "🏅", url: "/certificate-2.pdf" },
    { name: "Java Certification", issuer: "Professional Certification", icon: "☕", url: "/certificate-1.pdf" },
  ],
  viewAllUrl: "/certificate-1.pdf",
};

export const education = {
  degree: "B.Tech - Computer Science and Information Technology",
  institution: "Symbiosis University of Applied Sciences, Indore",
  cgpa: "",
  graduation: "2021",
  twelfth: "",
  tenth: "",
  duration: "2017 - 2021",
};

export const footerContent = {
  taglines: [
    "Software Engineering",
    "Java Development",
    "Spec-Driven Delivery",
  ],
  credential: "B.Tech CSIT · Symbiosis University of Applied Sciences",
  copyright: `© ${new Date().getFullYear()} Prateek Dubey | Built with React`,
};

export const emailjsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "YOUR_EMAILJS_SERVICE_ID",
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "YOUR_EMAILJS_TEMPLATE_ID",
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "YOUR_EMAILJS_PUBLIC_KEY",
};

