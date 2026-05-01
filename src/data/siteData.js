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
    role: "Software Engineer II",
    period: "April 2023 - May 2026",
    logo: "/PegaLogo.png",
    summary:
      "Built and shipped enterprise automation features in C#/.NET and TypeScript for robotic process automation workflows used by customers across 10+ business sectors. Owned feature design and implementation throughout the whole SDLC from requirements through release, partnering with product, QA, and engineering teams to deliver customer-facing enhancements. Performed code reviews and helped maintain engineering quality across shared codebases.",
    bullets: [
      "Developed AI-powered Autopilot capability in robotics automation application that reduced manual automation-building time and reduced customer workload by 20%.",
      "Extended AI-powered Autopilot to support legacy text emulators, enabling AI-assisted robotic automation for decades-old terminal-based systems still used in enterprise environments.",
      "Delivered features across the robotics automation desktop application and Web Extension Installer, improving automation workflow reliability and usability.",
      "Integrated third-party applications and environments, including browsers, Electron, Citrix, CEF, legacy text emulators, Flash, and Java, expanding automation compatibility for enterprise customers.",
      "Independently led the design and development of an internal agentic engineering dashboard with MCP server integration, prompt engineering, and GitHub Copilot CLI to accelerate development, testing, and delivery of AI-powered features.",
      "Owned the HTML Events feature from prototype to production, collaborating with the Product Manager and UI team to enable users to trigger specific events before and after control actions during automation.",
      "Worked collaboratively with engineering teammates to design and deliver browser multi-profile support for Chrome and Edge, enabling automations to run across multiple user profiles.",
    ],
  },
  {
    company: "Pegasystems",
    role: "Associate Software Engineer",
    period: "May 2020 - April 2023",
    logo: "/PegaLogo.png",
    summary:
      "Contributed to robotic automation tooling and developer experience improvements as part of the Pega Robot Studio engineering team.",
    bullets: [
      "Developed a local Citrix simulation tool, enabling developers to test and debug robotic automation applications without depending on live Citrix infrastructure.",
      "Created matching eye icon indicating that a control was matched to a target in our robotic automation application, giving users a clear understanding that a control was able to be used for automation.",
    ],
  },
  {
    company: "Pegasystems",
    role: "Software Engineer Intern",
    period: "June 2017 - May 2020",
    logo: "/PegaLogo.png",
    summary:
      "Contributed across installer tooling and legacy platform support while building strong engineering fundamentals in a production environment.",
    bullets: [
      "Added features to Web Extension Installer using C# and TypeScript that made it easier for users to determine how an installation may have failed and allowed users to install specific builds.",
      "Created translators for Flash/Flex using ActionScript and FlashDevelop.",
      "Worked in a production engineering environment with source control, command-line tooling, and sprint-based development.",
    ],
  },
  {
    company: "ADP",
    role: "Software Engineer Intern",
    period: "May 2019 - August 2019",
    logo: "/ADP-logo.jpg",
    summary:
      "Built a proof of concept for a next-generation messaging platform using React, Java, microservices, Spring Boot, REST APIs, and MongoDB to support multichannel customer notifications.",
    bullets: [],
  },
  {
    company: "Shaw Industries",
    role: "Software Engineer Intern",
    period: "August 2017 - December 2017",
    logo: "/shaw logo.png",
    summary:
      "Plant 54 | Collaborative Innovation Manufacturing — owned work across web apps, embedded projects, and experimental systems.",
    bullets: [
      "Developed a dependency-tracking website using HTML, CSS, TypeScript, and Aurelia.",
      "Created Facial Recognition Lock using Python and Raspberry Pi.",
      "Worked on and led other co-ops during the LED improvement process using C/C++ and Arduino.",
    ],
  },
  {
    company: "Shaw Industries",
    role: "Software Engineer Intern",
    period: "January 2017 - April 2017",
    logo: "/shaw logo.png",
    summary:
      "Plant IS | Business Intelligence — analyzed data and built reporting tools for the call center.",
    bullets: [
      "Created QlikView app for Call Center to take in data, and analyzed data in R.",
      "Used Visual Studio, C#, and Teradata to build data table views for business intelligence reporting.",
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
