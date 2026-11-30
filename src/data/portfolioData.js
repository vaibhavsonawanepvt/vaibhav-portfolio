import dpImg from '../assets/images/dp.png';
import profilePic from '../assets/images/profile-pic.png';
import universityImg from '../assets/images/1571638451phpyN6IpT.jpg';
import eduBadgeImg from '../assets/images/kindpng_2158189.png';
import projectCoverImg from '../assets/images/project-cover10.png';
import resumePdf from '../assets/Vaibhav-Sonawane-Resume.pdf';
import hackathonCertPdf from '../assets/certificates/Vaibhav-Sonawane-upGrad-AiVerse-Hackathon.pdf';
import simplilearnCertPdf from '../assets/certificates/Vaibhav-Sonawane-Simplilearn-ReactJS.pdf';
import accentureCertPdf from '../assets/certificates/Vaibhav-Sonawane-Accenture-Data-Analytics.pdf';

export const personalData = {
  name: "Vaibhav Sonawane",
  firstName: "Vaibhav",
  lastName: "Sonawane",
  phone: "+91 8862088631",
  phoneRaw: "+918862088631",
  email: "vaibhavsonawane.pvt@gmail.com",
  location: "Sangamner, Maharashtra, India",
  headline: "Frontend & Full-Stack Developer | React • Flutter • PostgreSQL",
  targetRole: "Frontend Engineer / Full-Stack Developer (Fresher)",
  shortBio: "Motivated Class of 2026 BCA graduate with strong hands-on expertise in React.js, Flutter, React Native, and Node.js. Proficient with PostgreSQL, MySQL, and modern Cloud Hosting (Vercel, Netlify, Render). Ready to join immediately.",
  detailedBio: `Hi! I am Vaibhav Sonawane, a passionate Software & Web Developer from Sangamner, Maharashtra. I graduated with a Bachelor of Computer Applications (BCA) from Mysore University (Class of 2026).

I specialize in building high-speed web and mobile applications using React.js, Flutter, and React Native. On the backend, I work comfortably with Node.js, Express, and databases like PostgreSQL, MySQL, and MongoDB. I also have hands-on experience deploying and hosting production web applications on Vercel, Netlify, Render, and GitHub Pages. As a dedicated fresher, I am eager to contribute clean, reliable code to high-impact teams.`,
  resumeLink: resumePdf,
  dpImage: dpImg,
  profileImage: profilePic,
  roles: [
    "Frontend Developer (Fresher)",
    "React.js Specialist",
    "Flutter & Mobile App Dev",
    "PostgreSQL & Database Enthusiast",
    "Full-Stack JavaScript Developer",
    "BCA Graduate (Class of 2026)"
  ],
  stats: [
    { label: "Graduation", value: "BCA 2026" },
    { label: "Projects Built", value: "15+" },
    { label: "Tech Masteries", value: "12+" },
    { label: "Availability", value: "Immediate" }
  ],
  fresherHighlights: [
    {
      title: "AiVerse Hackathon Winner (upGrad)",
      desc: "Recognized as part of the winning team at AiVerse Hackathon, Pune by upGrad for building innovative AI-driven software."
    },
    {
      title: "Full-Stack & Mobile Breadth",
      desc: "Proficient across React.js frontends, Flutter & React Native mobile apps, and Node.js with PostgreSQL/MongoDB backends."
    },
    {
      title: "Cloud & Deployment Ready",
      desc: "Experienced with live hosting, domain linking, CI/CD builds, and production deployments on Vercel, Netlify, and Render."
    },
    {
      title: "Strong CS & Database Core",
      desc: "Solid understanding of relational database schema design (PostgreSQL/MySQL), indexing, and REST API architectures."
    },
    {
      title: "Immediate Joining Availability",
      desc: "Available to start immediately for full-time on-site, hybrid, or remote developer positions."
    }
  ]
};

export const socialLinks = {
  github: "https://github.com/vaibhavsonawanepvt",
  githubRepos: "https://github.com/vaibhavsonawanepvt?tab=repositories",
  linkedin: "https://www.linkedin.com/in/vaibhav-sonawane-937324247/",
  email: "mailto:vaibhavsonawane.pvt@gmail.com",
  phone: "tel:+918862088631"
};

export const skillsData = {
  categories: [
    {
      id: "frontend",
      title: "Frontend Development",
      description: "Modern, responsive, component-driven user interfaces",
      skills: [
        { name: "React.js", level: 92, experience: "Advanced", iconType: "react", color: "#38bdf8" },
        { name: "JavaScript (ES6+)", level: 90, experience: "Advanced", iconType: "js", color: "#facc15" },
        { name: "HTML5 & Modern CSS3", level: 95, experience: "Advanced", iconType: "html", color: "#f97316" },
        { name: "Redux Toolkit", level: 82, experience: "Proficient", iconType: "redux", color: "#a855f7" },
        { name: "Responsive UI/UX", level: 96, experience: "Expert", iconType: "responsive", color: "#10b981" }
      ]
    },
    {
      id: "mobile",
      title: "Mobile App Development",
      description: "Cross-platform iOS and Android mobile solutions",
      skills: [
        { name: "Flutter & Dart", level: 82, experience: "Proficient", iconType: "flutter", color: "#02569b" },
        { name: "React Native", level: 78, experience: "Proficient", iconType: "reactnative", color: "#06b6d4" },
        { name: "Mobile UI & State Management", level: 84, experience: "Advanced", iconType: "mobileui", color: "#38bdf8" },
        { name: "App APIs & Navigation", level: 85, experience: "Advanced", iconType: "appnav", color: "#6366f1" }
      ]
    },
    {
      id: "backend_db",
      title: "Backend & Databases",
      description: "Server architecture, relational data, and NoSQL stores",
      skills: [
        { name: "PostgreSQL", level: 84, experience: "Proficient", iconType: "postgres", color: "#336791" },
        { name: "Node.js & Express", level: 82, experience: "Proficient", iconType: "node", color: "#22c55e" },
        { name: "MongoDB", level: 80, experience: "Proficient", iconType: "mongo", color: "#10b981" },
        { name: "MySQL", level: 82, experience: "Proficient", iconType: "mysql", color: "#0284c7" },
        { name: "RESTful Web APIs", level: 88, experience: "Advanced", iconType: "api", color: "#38bdf8" }
      ]
    },
    {
      id: "cloud_tools",
      title: "Cloud Hosting & DevOps",
      description: "Live deployment, hosting platforms, and version control",
      skills: [
        { name: "Cloud Hosting (Vercel, Netlify, Render)", level: 90, experience: "Advanced", iconType: "hosting", color: "#38bdf8" },
        { name: "Git & GitHub Version Control", level: 88, experience: "Advanced", iconType: "git", color: "#f97316" },
        { name: "Vite & Modern Build Tooling", level: 88, experience: "Advanced", iconType: "vite", color: "#6366f1" },
        { name: "Postman API Testing", level: 85, experience: "Proficient", iconType: "postman", color: "#fb923c" },
        { name: "Web3Forms Integration", level: 92, experience: "Advanced", iconType: "forms", color: "#f43f5e" }
      ]
    }
  ]
};

export const educationData = {
  degree: "Bachelor of Computer Applications (BCA)",
  university: "Mysore University",
  period: "2023 - 2026",
  status: "Graduated • Class of 2026",
  year: "2026",
  description: "Completed comprehensive computer applications degree focusing on software design, data structures, algorithms, relational database architectures (PostgreSQL & MySQL), object-oriented programming, and full-stack web applications.",
  universityImg: universityImg,
  badgeImg: eduBadgeImg,
  codingProficiency: [
    { name: "React.js & Frontend Architecture", percent: 92, color: "#38bdf8" },
    { name: "Flutter & Mobile Development", percent: 82, color: "#02569b" },
    { name: "PostgreSQL & Database Systems", percent: 84, color: "#336791" },
    { name: "Node.js & REST API Backends", percent: 80, color: "#22c55e" },
    { name: "Cloud Hosting & Deployments", percent: 90, color: "#6366f1" }
  ]
};

export const projectsData = [
  {
    id: 1,
    title: "Krushi Sathi AI Web Platform",
    category: "Full Stack",
    description: "Multilingual AI-driven agricultural platform empowering farmers with disease diagnostics, crop health analytics, real-time market rates, and interactive advisory built with React, Framer Motion, and i18next.",
    tech: ["React.js", "Framer Motion", "i18next", "REST APIs", "Vercel"],
    image: projectCoverImg,
    demoLink: "https://www.krushisathiai.in/",
    githubLink: "https://github.com/vaibhavsonawanepvt/Krushi-Sathi-AI-Website.",
    featured: true
  },
  {
    id: 2,
    title: "Krushi Sathi AI Backend & Gemini API",
    category: "Backend & API",
    description: "Production Node.js & Express REST microservice powering Krushi Sathi AI. Integrates Google Gemini Generative AI for automated agricultural disease diagnosis, dual database engines (PostgreSQL & MySQL), JWT authentication, Multer media streaming, Docker, and PM2.",
    tech: ["Node.js & Express", "Google Gemini AI", "PostgreSQL & MySQL", "JWT Auth", "Docker"],
    image: projectCoverImg,
    demoLink: "https://www.krushisathiai.in/",
    githubLink: "https://github.com/vaibhavsonawanepvt/krushisathiaibackend",
    featured: true
  },
  {
    id: 3,
    title: "ShareDrop Web (P2P & PostgreSQL)",
    category: "Full Stack",
    description: "Real-time cross-device file sharing and P2P data transfer web platform featuring QR code device pairing with html5-qrcode, PostgreSQL metadata storage, Express REST endpoints, and Multer multipart streaming.",
    tech: ["React.js", "Node.js & Express", "PostgreSQL", "QR Code API", "Tailwind CSS"],
    image: projectCoverImg,
    demoLink: "https://sharedropweb.vercel.app/",
    githubLink: "https://github.com/vaibhavsonawanepvt/sharedropweb",
    featured: true
  },
  {
    id: 4,
    title: "ShareDrop Cloud Relay & REST API",
    category: "Backend & API",
    description: "High-performance backend service and REST relay for ShareDrop P2P transfer network. Engineered with Express, PostgreSQL relational tracking, CORS security, Multer multipart streaming pipelines, and automated connection lifecycle management.",
    tech: ["Node.js & Express", "PostgreSQL", "REST APIs", "Multer", "CORS Middleware"],
    image: projectCoverImg,
    demoLink: "https://sharedropweb.vercel.app/",
    githubLink: "https://github.com/vaibhavsonawanepvt/sharedropapi",
    featured: true
  },
  {
    id: 5,
    title: "Krushi Sathi Admin Dashboard",
    category: "Admin & Tools",
    description: "Comprehensive administrative management console for agricultural data records, user role metrics, dynamic crop query analytics, and API health monitoring built with React, Axios, and modular dashboard widgets.",
    tech: ["React.js", "Axios", "REST API", "Admin Dashboard", "Cloud Hosting"],
    image: projectCoverImg,
    demoLink: "https://krushisathiaiadminpanel.vercel.app/login",
    githubLink: "https://github.com/vaibhavsonawanepvt/krushisathiaiadminpanel",
    featured: true
  },
  {
    id: 6,
    title: "Aarambh Tours & Travels",
    category: "React App",
    description: "Modern commercial booking and vehicle rental platform featuring interactive fleet catalogs, responsive travel package showcases, destination guides, and direct customer booking enquiry forms.",
    tech: ["React.js", "JavaScript (ES6+)", "Modern CSS3", "Booking Engine", "GitHub Pages"],
    image: projectCoverImg,
    demoLink: "https://aarambhtourstravels.vercel.app/",
    githubLink: "https://github.com/vaibhavsonawanepvt/Aarambh-Tours-Travels",
    featured: true
  },
  {
    id: 7,
    title: "Yogesh Tech Agency Showcase",
    category: "React App",
    description: "High-impact tech agency web showcase highlighting digital transformation services, interactive solutions portfolio, modern service matrices, and client conversion workflows using React and Tailwind.",
    tech: ["React.js", "Tailwind CSS", "React Router", "Responsive UI", "Vercel"],
    image: projectCoverImg,
    demoLink: "https://yogesh-tech-beta.vercel.app/",
    githubLink: "https://github.com/vaibhavsonawanepvt/Yogesh-Tech-",
    featured: true
  },
  {
    id: 8,
    title: "Vaibhav Developer Portfolio",
    category: "Portfolio",
    description: "Ultra-premium developer portfolio showcase built with React 19, Vite, modular CSS, interactive animations, resume delivery system, and live Web3Forms contact integration hosted on Vercel.",
    tech: ["React 19", "Vite", "Modular CSS", "PostgreSQL", "Web3Forms"],
    image: projectCoverImg,
    demoLink: "https://vaibhav-portfolio-wwf2.vercel.app/#home",
    githubLink: "https://github.com/vaibhavsonawanepvt/vaibhav-portfolio",
    featured: true
  }
];

export const certificationsData = [
  {
    id: 1,
    title: "Winning Team – AiVerse Hackathon, Pune",
    type: "Certificate of Achievement",
    issuer: "upGrad",
    date: "June 2026",
    skills: ["AI Hackathon", "Generative AI", "Problem Solving", "Team Leadership", "Innovation"],
    platform: "upgrad",
    platformIcon: "🏆",
    verified: true,
    file: hackathonCertPdf,
    isPdf: true,
    formatTag: "Official PDF Document",
    colorAccent: "crimson",
    credentialNote: "Awarded as part of the winning team at AiVerse Hackathon, Pune in recognition of outstanding performance and contribution by Mayank Kumar (Director | upGrad).",
    featured: true
  },
  {
    id: 2,
    title: "ReactJS for Beginners",
    type: "Certificate of Completion",
    issuer: "Simplilearn SkillUp",
    date: "February 25, 2025",
    skills: ["React.js", "Component Architecture", "JSX & Virtual DOM", "State Management", "Hooks"],
    platform: "simplilearn",
    platformIcon: "⚛️",
    verified: true,
    file: simplilearnCertPdf,
    isPdf: true,
    formatTag: "Official PDF Document",
    colorAccent: "cyan",
    credentialNote: "Verified certificate of completion issued by Krishna Kumar (CEO, Simplilearn) validating fundamental and component-driven React skills.",
    featured: true
  },
  {
    id: 3,
    title: "Data Analytics & Visualization Job Simulation",
    type: "Certificate of Completion",
    issuer: "Accenture • Forage",
    date: "March 1st, 2025",
    skills: ["Data Cleaning & Modeling", "Data Visualization", "Storytelling", "Client Presentation"],
    platform: "accenture",
    platformIcon: "📊",
    verified: true,
    file: accentureCertPdf,
    isPdf: true,
    formatTag: "Official PDF Document",
    colorAccent: "purple",
    verificationCode: "sjkA4AH42Q9d5CvTF | User: t9QTrG6E6bcus2DQs",
    credentialNote: "Completed practical job simulation in data understanding, cleaning, modeling, and client presentation issued by Caroline Dudley (MD, Accenture) & Tom Brunskill (CEO, Forage).",
    featured: true
  },
  {
    id: 4,
    title: "Node.js, Express & Database Systems",
    type: "Professional Certification",
    issuer: "Udemy & Professional Academy",
    date: "Certified 2026",
    skills: ["Node.js Runtime", "Express", "PostgreSQL", "MongoDB", "REST APIs"],
    platform: "udemy",
    platformIcon: "🎓",
    verified: true,
    file: null,
    isPdf: false,
    formatTag: "Curriculum Credential",
    colorAccent: "emerald",
    credentialNote: "Comprehensive backend architecture training validating REST API development, middleware pipelines, and relational database systems.",
    featured: false
  }
];

export const web3FormsConfig = {
  accessKey: "9be399a1-d1da-485c-a833-1af69a0d69f7",
  targetEmail: "vaibhavsonawane.pvt@gmail.com"
};
