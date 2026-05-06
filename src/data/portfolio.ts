export type Project = {
  title: string;
  description: string;
  preview: string;
  tags: string[];
  tech: string[];
  liveUrl?: string;
  githubUrl?: string;
  note?: string;
};

export const navItems = [
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#experience", label: "Work" },
  { href: "#contact", label: "Contact" },
];

export const projects: Project[] = [
  {
    title: "Tokenized Asset Platform",
    description:
      "Built dual-portal system (Issuer + Investor) for a real-world asset tokenization platform, enabling asset creation, token operations, portfolio tracking, and unified transaction workflows.",
    preview: "/projects/tokenized-asset-platform.png",
    tags: ["Top Project", "Fintech", "Confidential"],
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    note: "Developed in a professional role. Source code is confidential.",
  },
  {
    title: "Jharkhand Fisheries Portal",
    description:
      "Developed end-to-end frontend for a government portal with multi-role dashboards, scheme application workflows, and supply-chain tracking with role-based processing.",
    preview: "/projects/jharkhand-fisheries.png",
    tags: ["Government System", "Dashboard UI", "Workflow Management"],
    tech: ["HTML", "CSS", "JavaScript", "Tailwind CSS", "UI Architecture"],
    liveUrl: "https://www.jharkhandfisheries.com/main",
  },
  {
    title: "AI Face Recognition Platform",
    description:
      "Built frontend for an AI-powered attendance system with role-based dashboards, secure authentication flows, and real-time monitoring interfaces for workforce tracking.",
    preview: "/projects/ai-face-recognition.png",
    tags: ["AI Face Recognition", "Attendance Platform", "Multi-Role Dashboard"],
    tech: ["NextJs", "React", "Tailwind CSS", "Framer Motion"],
    note: "Developed as part of a professional role. Code and data are confidential.",
  },
      {
    title: "Desert Devil MMA",
    description:
      "Designed and developed a fighter-focused website with profile storytelling, performance highlights, and a strong personal brand presentation.",
    preview: "/projects/client-project.png",
    tags: ["Sports Website", "Personal Brand", "Client Project"],
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    liveUrl: "https://desert-devil-mma.vercel.app/",
    note: "Created for a real fighter using real data.",
  },
    {
    title: "AI Resume Architect",
    description:
      "Built an AI-powered resume builder experience with guided content generation, polished templates, and a clean UX for quickly creating professional resumes.",
    preview: "/projects/resume-architect.png",
    tags: ["AI Product", "Resume Builder", "SaaS UX"],
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "AI Integration"],
    liveUrl: "https://ai-resume-architect-sand.vercel.app/",
  },
  {
    title: "Freelancer CRM",
    description:
      "Designed a SaaS-style CRM dashboard for freelancers to manage clients, projects, invoices, and payments with a clean, scalable UI and product-like experience.",
    preview: "/projects/freelancer-crm.png",
    tags: ["Personal SaaS", "Dashboard", "MVP"],
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    liveUrl: "https://freelancer-crm-2mqf.vercel.app/login",
    githubUrl: "https://github.com/SnehaSharma7/freelancer-crm",
  },
  {
    title: "FitNova",
    description:
      "Developed a frontend-first fitness SaaS with animated landing pages, authentication flows, dashboard analytics, and workout/trainer discovery interfaces.",
    preview: "/projects/fitnova.png",
    tags: ["Fitness SaaS", "Product UX", "Animation"],
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    liveUrl: "https://fitnova-virid.vercel.app/",
    githubUrl: "https://github.com/SnehaSharma7/fitnova",
  },
  {
    title: "CivicEase",
    description:
      "Redesigned a government services platform focusing on accessibility, guided application flows, citizen dashboards, and improved usability across devices.",
    preview: "/projects/civicease.svg",
    tags: ["Gov Portal Redesign", "Accessibility", "UX"],
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    liveUrl: "https://civicease-delta.vercel.app/",
    githubUrl: "https://github.com/SnehaSharma7/civicease",
  },
];

export const skillGroups = [
  {
    title: "Frontend",
    skills: ["HTML", "CSS", "JavaScript", "React", "Next.js"],
  },
  {
    title: "Styling",
    skills: ["Tailwind CSS", "Responsive Design", "UI/UX Implementation"],
  },
  {
    title: "Tools",
    skills: ["Git", "GitHub", "Figma", "APIs", "Debugging"],
  },
];

export const services = [
  "SaaS Dashboard UI Development",
  "Landing Page Design & Development",
  "Figma to Code (Pixel Perfect)",
  "Responsive Website Development",
  "UI Revamp & Optimization",
];

export const experienceItems = [
  {
    company: "Enterprise Projects (Confidential)",
    title: "Frontend Engineer",
    summary:
      "Worked on production-grade applications across fintech, government systems, and SaaS platforms. Built dashboard-heavy interfaces, role-based systems, and workflow-driven products focused on performance, scalability, and usability.",
    points: [
      "Built dashboard-heavy interfaces with complex workflows and role-based access",
      "Designed scalable component systems for consistency and reuse",
      "Optimized UI performance for faster load times and smoother interactions",
      "Collaborated with backend and product teams to deliver end-to-end features",
      "Focused on usability, clarity, and real-world problem solving in UI",
      "Used AI-assisted tools to speed up development, optimize code, and reduce debugging time"
    ],
  },
];
