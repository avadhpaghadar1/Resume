/* Change this file to get your personal Porfolio */

// Website related settings
const settings = {
  isSplash: false,
};

//SEO Related settings
const seo = {
  title: "Avadh Paghadar | Software Engineer | AI Engineering & Evaluation",
  description:
    "Software Engineer with 3+ years across internship and professional roles, specializing in backend engineering, application architecture, REST APIs, CRM/SaaS platforms, and third-party integrations. Experienced with PHP, Python, JavaScript, Laravel, React.js, Node.js, MySQL, coding-agent evaluation, AI API experimentation, and machine-learning fundamentals.",
  og: {
    title: "Avadh Paghadar | Software Engineer | AI Engineering & Evaluation",
    type: "website",
    url: "https://avadhpaghadar1.github.io/Resume",
  },
};

//Home Page
const greeting = {
  title: "Avadh Paghadar",
  logo_name: "Avadh Paghadar",
  nickname: "",
  subTitle:
    "Software Engineer | AI Engineering & Evaluation | SaaS, CRM & Automation",
  resumeLink: "./Avadh_Paghadar_AI_Engineering.pdf",
  portfolio_repository: "",
  githubProfile: "https://github.com/avadhpaghadar1/",
  linkedinProfile: "https://www.linkedin.com/in/avadh-paghadar-92a074271/",
};

const professionalSummary = {
  title: "Professional Summary",
  description:
    "Software Engineer with 3+ years of development experience across internship and professional roles, specializing in backend development, application architecture, REST APIs, CRM/SaaS platforms, database management, and third-party integrations. Experienced in independently designing application architecture and developing maintainable software solutions using PHP, Python, JavaScript, Laravel, React.js, Node.js, and MySQL. Additional experience in coding-agent benchmark tasks, reference solutions, test validation, and AI output evaluation through Snorkel AI qualification and evaluation exercises. Familiar with AI API experimentation and machine-learning fundamentals.",
  languages: ["English", "Hindi", "Gujarati"],
};

const socialMediaLinks = [
  {
    name: "Gmail",
    link: "mailto:avadhpaghadar1@gmail.com",
    fontAwesomeIcon: "fa-google",
    iconType: "fab",
    backgroundColor: "#EA4335",
  },
  {
    name: "LinkedIn",
    link: greeting.linkedinProfile,
    fontAwesomeIcon: "fa-linkedin-in",
    backgroundColor: "#0A66C2",
  },
  {
    name: "GitHub",
    link: greeting.githubProfile,
    fontAwesomeIcon: "fa-github",
    backgroundColor: "#24292E",
  },
];

const skills = {
  data: [
    {
      title: "Software Engineering & AI Evaluation",
      fileName: "FullStackImg",
      skills: [
        "Programming — Python, PHP, JavaScript, TypeScript",
        "Frameworks & Databases — Laravel, CodeIgniter, React.js, Node.js, Express.js, MySQL, MongoDB",
        "Software Development & Architecture — Backend Engineering, Full-Stack Application Development, REST API Design, MVC Architecture, Database Design, Application Architecture, Authentication, Authorization, Debugging, Performance Optimization",
        "AI Engineering & Integration — AI Application Development, LLM Integration, OpenAI API, AI-Assisted Workflows, API-Based AI Integration, Intelligent Automation",
        "AI Evaluation & Benchmarking — Coding-Agent Evaluation, Benchmark Development, Reference Solutions, Task Specification, Evaluation Rubrics, LLM Quality Assessment, Agent Tool-Use Evaluation, Test Validation, Failure Analysis",
        "Testing, DevOps & Integrations — Docker, Git, GitHub, Linux/WSL, Harbor, Postman, Automated Testing, Regression Testing, CI/CD, GitHub Actions, AWS, Stripe, Quickbase",
      ],
      softwareSkills: [
        { skillName: "Python", fontAwesomeClassname: "logos-python" },
        { skillName: "PHP", fontAwesomeClassname: "logos-php" },
        { skillName: "Laravel", fontAwesomeClassname: "logos-laravel" },
        { skillName: "JavaScript", fontAwesomeClassname: "logos-javascript" },
        { skillName: "TypeScript", fontAwesomeClassname: "logos-typescript" },
        { skillName: "React", fontAwesomeClassname: "logos-react" },
        { skillName: "Node.js", fontAwesomeClassname: "logos-nodejs" },
        { skillName: "Express.js", fontAwesomeClassname: "logos-express" },
        { skillName: "Docker", fontAwesomeClassname: "logos-docker-icon" },
        { skillName: "Git", fontAwesomeClassname: "logos-git-icon" },
        { skillName: "MySQL", fontAwesomeClassname: "logos-mysql" },
        { skillName: "MongoDB", fontAwesomeClassname: "logos-mongodb" },
      ],
    },
  ],
};

// Education Page
const competitiveSites = {
  competitiveSites: [],
};

const degrees = {
  degrees: [
    {
      title: "Atmiya University",
      subtitle: "M.Sc. Information Technology",
      logo_path: "atmiya.png",
      alt_name: "Atmiya University",
      duration: "2024 – 2026",
      descriptions: ["⚡ M.Sc. in Information Technology."],
      website_link: "",
    },
    {
      title: "Darshan University",
      subtitle: "B.Sc. Information Technology",
      logo_path: "darshan.png",
      alt_name: "Darshan University",
      duration: "2021 – 2024",
      descriptions: ["⚡ Completed B.Sc. in Information Technology."],
      website_link: "",
    },
  ],
};

const certifications = {
  certifications: [
    {
      title: "HackerRank",
      subtitle: "Software Engineer",
      logo_path: "hackerrank.png",
      alt_name: "HackerRank",
      descriptions: ["⚡ HackerRank Software Engineer certification."],
      website_link: "https://www.hackerrank.com/certificates/4441773a814c",
      certificate_link: "https://www.hackerrank.com/certificates/4441773a814c",
    },
    {
      title: "HackerRank",
      subtitle: "Frontend Developer",
      logo_path: "hackerrank.png",
      alt_name: "HackerRank",
      descriptions: ["⚡ HackerRank Frontend Developer certification."],
      website_link: "https://www.hackerrank.com/certificates/c78db2d63564",
      certificate_link: "https://www.hackerrank.com/certificates/c78db2d63564",
    },
  ],
};

// Experience Page
const experience = {
  title: "Experience",
  subtitle: "Work and Internship",
  description:
    "Professional experience in software engineering, CRM/SaaS applications, backend services, REST APIs, and web development.",
  header_image_path: "experience.svg",
  sections: [
    {
      title: "Work",
      work: true,
      experiences: [
        {
          title: "Software Engineer",
          company: "CRM Punch",
          company_url: "",
          logo_path: "crmpunch.png",
          duration: "04/2025 – Present",
          location: "",
          description:
            "• Develop and maintain CRM/SaaS applications, backend services, REST APIs, and business automation workflows.\n• Contribute to CRM and AI-related software projects, implementing application features and supporting business process automation.\n• Develop application features using PHP, Laravel, JavaScript, React.js, Node.js, and MySQL.\n• Implement third-party integrations, application logic, authentication, authorization, and database-driven workflows.\n• Optimize backend services and MySQL queries, contributing to API response-time improvements of up to 35%; support Docker, CI/CD, and production troubleshooting.",
          color: "#334155",
        },
        {
          title: "Full Stack Developer (LAMP Stack)",
          company: "Techxperts",
          company_url: "",
          logo_path: "techxperts.png",
          duration: "04/2024 – 04/2025",
          location: "",
          description:
            "• Developed and maintained PHP-based applications using Laravel, CodeIgniter, and MySQL.\n• Built backend modules, REST APIs, database-driven functionality, and reusable business logic using MVC architecture.\n• Integrated Stripe, Quickbase, and external APIs to support payment processing and business workflows.\n• Performed debugging, SQL optimization, application testing, and deployment support.",
          color: "#1E293B",
        },
      ],
    },
    {
      title: "Internships",
      experiences: [
        {
          title: "Web Developer Intern",
          company: "Agendeas Solution LLP",
          company_url: "",
          logo_path: "agendeas.png",
          duration: "11/2023 – 02/2024",
          location: "",
          description:
            "• Developed MERN applications using MongoDB, Express.js, React.js, and Node.js.\n• Contributed to web application features, frontend-backend integration, REST API testing, debugging, and application development.",
          color: "#475569",
        },
      ],
    },
  ],
};

// Projects Page
const projectsHeader = {
  title: "Projects",
  description:
    "Software engineering, coding-agent benchmark development, and AI evaluation work.",
  avatar_image_path: "projects_image.svg",
};

// Projects Page (local data)
// Keep the shape compatible with GithubRepoCard to avoid extra refactors.
const projects = {
  data: [
    {
      id: "proj-1",
      name: "Coding-Agent Benchmark Development & Evaluation",
      description:
        "Snorkel AI — Terminus 2nd Edition qualification and task submissions. Developed task specifications, expected behavior, environment setup, reference implementations, and acceptance criteria. Executed agent evaluation workflows with Docker, Git, and Harbor against reference solutions and no-op baselines. Evaluated implementation correctness, task compliance, regression behavior, verifier reliability, and automated test coverage. Investigated task ambiguity and agent failure patterns, including incomplete implementations and incorrect behavior in a JavaScript/TypeScript graph-component task.",
      url: "",
      languages: [
        { name: "Docker", iconifyClass: "logos-docker-icon" },
        { name: "Git", iconifyClass: "logos-git-icon" },
      ],
    },
    {
      id: "proj-2",
      name: "AI Agent Evaluation & Rubric Exercises",
      description:
        "Dynamo / OpenClaw / Atlas training and practice. Assessed task understanding, action selection, tool usage, output correctness, and task completion; applied structured criteria to identify reasoning inconsistencies, incorrect assumptions, incomplete outputs, and verification failures.",
      url: "",
      languages: [],
    },
    {
      id: "proj-3",
      name: "Document Management System",
      description:
        "Designed and developed a document management application with REST APIs, role-based authorization, document search, and automated workflows. Implemented secure access controls, input validation, and maintainable backend functionality. (Laravel, MySQL)",
      url: "",
      languages: [
        { name: "Laravel", iconifyClass: "logos-laravel" },
        { name: "MySQL", iconifyClass: "logos-mysql" },
      ],
    },
  ],
};

const publicationsHeader = {
  title: "Publications",
  description: "",
  avatar_image_path: "projects_image.svg",
};

const publications = {
  data: [],
};

// Contact Page
const contactPageData = {
  contactSection: {
    title: "Contact Me",
    profile_image_path: "Profile.png",
    description:
      "Software Engineer focused on AI engineering and evaluation, SaaS, CRM, and automation.",
  },
  blogSection: {
    title: "",
    subtitle: "",
    link: "",
    avatar_image_path: "blogs_image.svg",
  },
  addressSection: {
    title: "Address",
    subtitle: "Ahmedabad, Gujarat, India",
    locality: "Ahmedabad",
    country: "India",
    region: "Gujarat",
    postalCode: "",
    streetAddress: "",
    avatar_image_path: "address_image.svg",
    location_map_link:
      "https://www.google.com/maps/search/?api=1&query=Ahmedabad%2C%20Gujarat",
  },
  phoneSection: {
    title: "Phone",
    subtitle: "+91 84602 17965",
  },
};

export {
  settings,
  seo,
  greeting,
  professionalSummary,
  socialMediaLinks,
  skills,
  competitiveSites,
  degrees,
  certifications,
  experience,
  projectsHeader,
  projects,
  publicationsHeader,
  publications,
  contactPageData,
};
