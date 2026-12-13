export interface TimelineEntry {
  heading: string;
  body: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  role: string;
  meta: string;
  description: string;
  technologies: string[];
  images: string[];
  mobile?: boolean;
  githubUrl: string;
  liveUrl?: string;
}

export const personalInfo = {
  name: "Siddhesh Dighe",
  greeting: "Hello, I’m Siddhesh,",
  titleLine1: "Full Stack",
  titleLine2: "Web Developer",
  locationLine: "based in Nashik, India.",
  location: "Nashik, India",
  email: "23amtics378@gmail.com",
  phone: "7276083640",
  phoneDisplay: "+91 7276083640",
  linkedin: "https://www.linkedin.com/in/siddhesh-dighe-a7042737a/",
  linkedinDisplay: "linkedin.com/in/siddhesh-dighe-a7042737a",
  github: "https://github.com/siddheshdighe12",
  githubDisplay: "github.com/siddheshdighe12",
  resumePath: "/resume.pdf",
  profileImage: "/images/profile.jpg",
  contactImage: "/images/contact-desk.png",
  aboutIntro:
    "I'm a Computer Science student interested in web and app development and programming. I enjoy learning new technologies and building practical projects. I'm quick to learn, adaptable, and passionate about creating useful digital experiences through technology.",
  workIntro:
    "Here are selected web, mobile, and AI projects I have built—combining clean user interfaces with practical full-stack architecture.",
  contactIntro:
    "I'm always open to discussing web development projects, internship opportunities, or collaborating on new ideas. Feel free to reach out directly.",
};

export const aboutEntries: TimelineEntry[] = [
  {
    heading: "2023 – 2027 · Education",
    body: [
      "Pursuing B.Tech in Computer Science Engineering at Asha M. Tarsadia Institute of Computer Science, Uka Tarsadia University, Bardoli (CGPA: 7.5).",
    ],
  },
  {
    heading: "2025 – 2025 · Web Developer Intern, CodeAlpha",
    body: [
      "Remote, Mumbai — Built and maintained projects including a real-time chat app and an e-commerce website using React, MongoDB, Express.js, Node.js, and Tailwind CSS while collaborating with developers on updates and bug fixes.",
    ],
  },
  {
    heading: "Skills & Languages",
    body: [
      "Programming: C, Java, Python, JavaScript, TypeScript",
      "Frameworks: React, Next.js, Node.js, Express, Tailwind CSS",
      "Databases & Tools: MySQL, MongoDB, Firebase · Git, GitHub, Postman, Docker",
      "Soft Skills: Teamwork, Adaptability, Time Management, Collaboration · Languages: Hindi, English",
    ],
  },
];

export const projects: ProjectItem[] = [
  {
    id: "invoice-billing-system",
    title: "Invoice & Billing System",
    role: "Developer",
    meta: "Role: Developer · React, Redux, Node.js, MongoDB",
    description:
      "Built a full-stack invoice and billing management system featuring revenue analytics, GST-ready invoice PDFs with QR verification, customer & product management, activity logs, and company tax settings.",
    technologies: [
      "React",
      "Redux",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Tailwind CSS",
    ],
    images: [
      "/projects/invoice-dashboard.jpg",
      "/projects/invoice-detail.jpg",
      "/projects/invoice-activity.jpg",
      "/projects/invoice-settings.jpg",
    ],
    githubUrl: "https://github.com/siddheshdighe12/invoice-billing-system",
    liveUrl: "https://invoice-billing-system-ten.vercel.app/settings",
  },
  {
    id: "weather-app",
    title: "Weather App",
    role: "Developer",
    meta: "Role: Developer · React Native, Weather API",
    description:
      "Developed a responsive weather application that provides real-time weather updates, temperature, humidity, and forecast data using a weather API.",
    technologies: [
      "React Native",
      "Node.js",
      "Express.js",
      "Weather API",
      "Tailwind CSS",
    ],
    images: ["/projects/weather.jpeg", "/projects/weather2.jpeg"],
    mobile: true,
    githubUrl: "https://github.com/siddheshdighe12/WeatherApp",
  },
  {
    id: "resume-analyzer",
    title: "Resume Analyzer",
    role: "Developer",
    meta: "Role: Developer · React, Gemini AI, MongoDB",
    description:
      "Developed an AI-powered resume analyzer that evaluates resumes against job descriptions, identifies skill gaps, and provides personalized recommendations to improve candidate-job matching.",
    technologies: [
      "React",
      "Node.js",
      "Express.js",
      "Google Gemini API",
      "MongoDB",
      "Tailwind CSS",
    ],
    images: ["/projects/resume-dashboard.png", "/projects/resume-login.png"],
    githubUrl: "https://github.com/siddheshdighe12/ResumeAnalyzer",
    liveUrl: "https://resume-analyzer-siddhesh3.vercel.app",
  },
  {
    id: "chatrio",
    title: "Chatrio",
    role: "Developer",
    meta: "Role: Developer · React Native, Supabase, Socket.io",
    description:
      "Built a real-time chat and calling mobile application using React Native, Node.js, Express.js, Supabase, and Socket.io supporting instant messaging, group chats, audio calls, and video calls.",
    technologies: [
      "React Native",
      "Node.js",
      "Express.js",
      "Supabase",
      "Socket.io",
      "Audio & Video Call",
    ],
    images: [
      "/projects/chatrio-login.jpg",
      "/projects/chatrio-chats.jpg",
      "/projects/chatrio-groups.png",
      "/projects/chatrio-settings.jpg",
    ],
    mobile: true,
    githubUrl: "https://github.com/siddheshdighe12/chatrio-mobile",
  },
];
