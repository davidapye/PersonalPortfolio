import {
  FiCpu,
  FiLayers,
  FiCode,
  FiMail,
  FiMapPin,
  FiStar,
} from "react-icons/fi";

export const navItems = [
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const skillGroups = [
  {
    title: "AI + Automation",
    icon: FiCpu,
    items: [
      "LLM product integration",
      "Prompt and workflow design",
      "AI-assisted developer tooling",
      "Automation architecture",
      "Rapid prototyping",
    ],
  },
  {
    title: "Frontend + Product",
    icon: FiLayers,
    items: [
      "React",
      "Next.js",
      "TypeScript / JavaScript",
      "Responsive UI systems",
      "Performance-minded UX",
    ],
  },
  {
    title: "Backend + Platform",
    icon: FiCode,
    items: [
      "C# / .NET",
      "Java",
      "REST APIs",
      "MongoDB / SQL",
      "Git, CI, Agile delivery",
      "Firebase",
      "AWS"
    ],
  },
];

export const experience = [
  {
    company: "Pegasystems",
    role: "Software Engineer",
    period: "June 2017 - May 2026",
    logo: "/PegaLogo.png",
    summary:
      "Built and shipped enterprise automation features in C#/.NET and TypeScript for robotic process automation workflows used by customers across 10+ industries.",
    bullets: [
      "Developed AI-powered Autopilot capabilities in Pega Robot Studio that reduced manual automation-building time and helped customers save 3+ hours per day.",
      "Delivered features across the Robot Studio desktop application and Web Extension Installer, improving automation workflow reliability and usability.",
      "Integrated 10+ applications and environments, including Chrome, Electron, Citrix, and legacy text emulators, expanding compatibility for enterprise customers.",
      "Built an internal agentic engineering dashboard with MCP server integration using Github Copilot CLI to streamline development and testing of AI-powered features. Allowing developers to complete user stories and issues faster.",
      "Owned feature design and implementation from requirements through release, partnering with product, QA, and engineering teams to deliver customer-facing enhancements.",
      "Performed code reviews and helped maintain engineering quality across shared codebases."
    ],
  },
  {
    company: "ADP",
    role: "Software Engineer Intern",
    period: "May 2019 - August 2019",
    logo: "/ADP-logo.jpg",
    summary:
      "Built a proof of concept for a next-generation messaging platform using React, Java, Spring Boot, REST APIs, and MongoDB to support multichannel customer notifications.",
    bullets: [
      "Full-stack ownership of a messaging host prototype, including frontend development, backend API design, and database modeling."    ],
  },
  {
    company: "Pegasystems",
    role: "Software Engineer Intern",
    period: "December 2017 - May 2019, August 2019 - May 2020",
    logo: "/PegaLogo.png",
    summary:
      "Contributed across installer tooling, browser-adjacent workflows, and legacy platform support while building strong engineering fundamentals.",
    bullets: [
      "Added features to the Web Extension Installer using C# and TypeScript.",
      "Created translators for Flash/Flex using ActionScript and FlashDevelop.",
      "Worked in a production engineering environment with source control, command-line tooling, and sprint-based development.",
    ],
  },
  {
    company: "Shaw Industries",
    role: "Software Engineer Co-op",
    period: "January 2017 - April 2017, August 2017 - December 2017",
    logo: "/shaw logo.png",
    summary:
      "Worked under the Collabortive Innovation Manufacturing team (CIM), owning work across web apps, embedded projects, and experimental systems.",
    bullets: [
      "Built a dependency tracking website with TypeScript, Aurelia, HTML/CSS, and SQL.",
      "Created a facial recognition lock with Python and Raspberry Pi.",
      "Led fellow co-ops during LED process improvements using C/C++ and Arduino."
    ],
  },
  {
    company: "Pegasystems",
    role: "Technical Support Intern",
    period: "June 2017 - August 2017",
    logo: "/PegaLogo.png",
    summary:
      "Provided technical support for enterprise customers around the world using Pega Robot Studio, gaining early exposure to customer needs and software troubleshooting in a production environment.",
      bullets: [],
  },
  {
    company: "Shaw Industries",
    role: "Software Engineer Co-op",
    period: "January 2017 - April 2017",
    logo: "/shaw logo.png",
    summary:
      "Worked under the Business Intelligence team, analyzing data in R and SQL.",
    bullets: [
      "Created QlikView app for Call Center to take in data, and analyzed data in R.",
      "Visual Studios and Teradata to show data tables using C#."
    ],
  },
  {
    company: "Atlanta's Mobile Computer Service",
    role: "IT Technician",
    period: "May 2015 - January 2017",
    logo: "/AMCS_LOGO.jpg",
    summary:
      "Traveled to client sites to troubleshoot and repair hardware and software issues, showing strong customer service skills and technical problem-solving early in career.",
    bullets: [
      "Programmed company website using HTML/CSS and JavaScript.",
      "Started online Ebay business selling refurbished electronics, handling all aspects of the business including repair, customer service, and logistics.",
      "Repaired and supported windows machines, printers, servers, and networks for residential and business customers, often under time-sensitive conditions."
    ],
  },
];

export const projects = [
  {
    title: "AI-Ready Portfolio Website",
    description:
      "A polished personal branded website.",
    tags: ["Next.js", "Responsive Design", "EmailJS"],
    links: [{ label: "View Resume", href: "/DavidPye_Resume2026.pdf" }],
  },
  {
    title: "PyeLightStudios Photography Website and Client Gallery",
    description:
      "A photography delivery platform with private galleries, admin upload tools, mobile-aware gallery performance improvements, and client-focused UX.",
    tags: ["React", "Firebase", "Storage", "Performance"],
    links: [{ label: "PyeLightStudios.com", href: "https://www.pyelightstudios.com" }],
  },
  {
    title: "Hercules — Agentic Engineering Dashboard",
    description:
      "A kanban-style dashboard mockup for an agentic engineering workflow: backlog, in-progress, and review columns with per-card detail views showing agent timelines, branch info, and notes. Built as a zero-dependency vanilla JS SPA so it can drop straight into a portfolio.",
    tags: ["Vanilla JS", "HTML/CSS", "SPA", "Agentic AI"],
    links: [{ label: "Open Dashboard", href: "/hercules/index.html" }],
  },
  {
    title: "Machine Learning Plant Identifier Mobile App",
    description:
      "Built a machine learning plant identification mobile app as part of university coursework, using a custom-trained model and Swift UI to identify plant species from a live camera view.",
    tags: ["Swift", "Machine Learning", "Mobile Development"],
    links: [],
  },
  {
    title: "3D printed Smart Chess Board",
    description:
      "Built a smart chess board that lights up to show legal moves when a piece is lifted, using an Arduino, C++, 3D Printing, and LED lights to create an interactive physical chess experience.",
    tags: ["3D Printing","C/C++", "AI", "Arduino"],
    links: [],
  },
  {
    title: "Pye's Bakery Website",
    description:
      "Built an online storefront bakery website with AWS and Node.js",
    tags: ["AWS", "Node.js", "EC2", "S3", "RDS"],
    links: [{ label: "Pye's Bakery", href: "http://54.158.203.204:8080" }],
  },
];

export const education = [
  {
    school: "Kennesaw State University",
    degree: "Bachelor’s degree in Computer Science",
    detail:
      "Relevant coursework: Artificial Intelligence, Machine Learning,  Machine Vision, Data Structures, Algorithm Analysis, Intro to Database Systems, Operating Systems, Computer Organization and Architecture, Technical Writing."
  },
];

export const contactDetails = [
  {
    icon: FiMail,
    label: "Email",
    value: "Let’s talk about senior software or AI engineering opportunities",
  },
  {
    icon: FiMapPin,
    label: "Location",
    value: "Open to impactful roles where product thinking and engineering execution both matter",
  },
  {
    icon: FiStar,
    label: "Focus",
    value: "Senior Software Engineer, AI Engineer, frontend/backend full-stack opportunities",
  },
];
