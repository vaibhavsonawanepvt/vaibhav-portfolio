import dpImg from '../assets/images/dp.png';
import profilePic from '../assets/images/profile-pic.png';
import universityImg from '../assets/images/1571638451phpyN6IpT.jpg';
import eduBadgeImg from '../assets/images/kindpng_2158189.png';
import projectCoverImg from '../assets/images/project-cover10.png';
import resumePdf from '../assets/Vaibhav-Sonawane-Resume.pdf';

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
  github: "https://github.com/vaibhav8845",
  githubRepos: "https://github.com/vaibhav8845?tab=repositories",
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
    title: "Password Generator Pro",
    category: "React App",
    description: "A secure and customizable web application to generate bulletproof passwords with configurable length, character sets (uppercase, lowercase, numbers, special symbols), real-time strength evaluation, and one-tap clipboard copy.",
    tech: ["React.js", "JavaScript", "CSS Modules", "Clipboard API", "Vercel Hosting"],
    image: projectCoverImg,
    demoLink: "https://vaibhav8845.github.io/Vaibhav-Portfolio/",
    githubLink: "https://github.com/vaibhav8845",
    featured: true
  },
  {
    id: 2,
    title: "Instant QR Code Generator",
    category: "Utility Tool",
    description: "A fast, interactive QR Code generator that converts any text, link, contact, or Wi-Fi credential into high-resolution scannable QR codes instantly via dynamic API integration with instant SVG/PNG download.",
    tech: ["React.js", "REST API", "Dynamic Fetch", "Canvas", "Cloud Hosting"],
    image: projectCoverImg,
    demoLink: "https://vaibhav8845.github.io/Vaibhav-Portfolio/",
    githubLink: "https://github.com/vaibhav8845",
    featured: true
  },
  {
    id: 3,
    title: "Multi-Theme Smart Calculator",
    category: "React App",
    description: "A feature-packed responsive calculator capable of executing standard arithmetic operations, decimal math, percentage calculations, memory operations, and seamless switching between 3 distinct aesthetic UI themes.",
    tech: ["React.js", "State Management", "Theme System", "CSS3", "GitHub Pages"],
    image: projectCoverImg,
    demoLink: "https://vaibhav8845.github.io/Vaibhav-Portfolio/",
    githubLink: "https://github.com/vaibhav8845",
    featured: true
  },
  {
    id: 4,
    title: "Full-Stack Developer Showcase",
    category: "Portfolio",
    description: "High-performance developer showcase built with modular React architecture, PostgreSQL/database demonstrations, Flutter capabilities, and live Web3Forms messaging.",
    tech: ["React 19", "Vite", "Modular CSS", "PostgreSQL", "Cloud Hosting"],
    image: projectCoverImg,
    demoLink: "#",
    githubLink: "https://github.com/vaibhav8845",
    featured: true
  }
];

export const certificationsData = [
  {
    id: 1,
    title: "Web Development (HTML, CSS & JS)",
    issuer: "Udemy & Professional Academy",
    date: "Certified 2026",
    skills: ["HTML5", "CSS3", "Responsive Layouts", "Flexbox & Grid"],
    platform: "udemy",
    verified: true
  },
  {
    id: 2,
    title: "React.js Complete Masterclass",
    issuer: "Udemy",
    date: "Certified 2026",
    skills: ["Hooks", "Custom Hooks", "State Management", "Redux Toolkit", "Routing"],
    platform: "udemy",
    verified: true
  },
  {
    id: 3,
    title: "Node.js, Express & Database Systems",
    issuer: "Udemy",
    date: "Certified 2026",
    skills: ["Node.js Runtime", "Express", "PostgreSQL", "MongoDB", "REST APIs"],
    platform: "udemy",
    verified: true
  },
  {
    id: 4,
    title: "Mobile App Development (Flutter & React Native)",
    issuer: "Professional Course",
    date: "Certified 2026",
    skills: ["Flutter & Dart", "React Native", "Cross-Platform Apps", "Mobile Navigation"],
    platform: "mobile",
    verified: true
  }
];

export const web3FormsConfig = {
  accessKey: "9be399a1-d1da-485c-a833-1af69a0d69f7",
  targetEmail: "vaibhavsonawane.pvt@gmail.com"
};
