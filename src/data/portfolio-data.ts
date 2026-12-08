// ============================================================
// 📝 PORTFOLIO DATA — Edit this file to update your portfolio & CV
// ============================================================

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface TrainingItem {
  title: string;
  organization: string;
  organizationUrl?: string;
  date: string;
  location: string;
  credentialId?: string;
  certificateImage?: string;
  description: string;
  tags: string[];
}

export interface ProjectItem {
  title: string;
  roleTag: string;
  description: string;
  techStack: string[];
  features: string[];
  liveUrl: string;
  githubUrl: string;
  image: string;
}

export const personalInfo = {
  name: "Mohamed Khaled",
  fullName: "Mohamed Khaled Hamed",
  title: "Full Stack PHP Developer | Backend-Focused",
  subtitle: "Full Stack PHP Developer | Backend-Focused",
  heroDescription:
    "Full Stack PHP Developer and Computer Science student at Mansoura University, with hands-on experience in PHP, Laravel, and MySQL. Backend-focused, with a strong interest in building scalable web applications, RESTful APIs, and efficient database solutions.",
  email: "mohamedkhaled8437@gmail.com",
  phone: "+20 1018800983",
  location: "Mansoura, Egypt",
  linkedin: "https://www.linkedin.com/in/mohamed-khaled-132558375",
  github: "https://github.com/MohamedKhaled8437",
  facebook: "https://www.facebook.com/mohamed.khaled.523038?locale=ar_AR",
  profileImage: "", // ← لو عايز تحط صورتك، حطها في public/profile.jpg واكتب "/profile.jpg" هنا
};

export const aboutMe = {
  paragraphs: [
    "I'm Mohamed Khaled, a third-year student at the Faculty of Computers & Information, Mansoura University, and a Backend-focused Full Stack PHP Developer.",
    "I have completed the Full Stack PHP training at NTI, gaining practical experience in PHP, Laravel, MySQL, RESTful APIs, and relational database design.",
    "Additionally, I have supplementary knowledge of WordPress, Elementor, and website customization tools for building responsive websites.",
    "I'm passionate about developing efficient backend solutions, writing clean and scalable code, and gaining real-world experience through collaborative software projects.",
  ],
  highlights: [
    "🎓 3rd Year — Faculty of Computers & Information, Mansoura University",
    "🏢 Department: Systems and Information",
    "📜 NTI Full Stack PHP Training — Completed",
    "🌐 Creativa WordPress with AI Training (40 Hours) — Completed",
    "💻 Focused on Backend Development using PHP & Laravel.",
  ],
};

export const trainings: TrainingItem[] = [
  {
    title: "AI-Powered WordPress Training Program (40 Hours)",
    organization: "Creativa Innovation Hub (ITIDA / TIEC)",
    organizationUrl: "",
    date: "28 Oct 2026 – 22 Nov 2026",
    location: "Mansoura, Egypt",
    credentialId: "09672e5",
    certificateImage: "/certificates/creativa-wordpress.jpg",
    description:
      "Completed a 40-hour AI-Powered WordPress training program at Creativa Innovation Hub, Mansoura (operated by Visioneering). Gained hands-on experience in Elementor, theme customization, plugin management, and responsive website development.",
    tags: ["WordPress", "Elementor", "Theme Customization", "Responsive Design"],
  },
  {
    title: "Full Stack PHP Development Training",
    organization: "National Telecommunication Institute (NTI)",
    organizationUrl: "",
    date: "2025",
    location: "Mansoura, Egypt",
    description:
      "Completed an intensive Full Stack PHP training program covering PHP, Laravel, MySQL, and modern web development practices. Built web applications applying MVC architecture, RESTful APIs, authentication flows, and database design.",
    tags: ["PHP", "Laravel", "MySQL", "MVC Architecture", "REST APIs"],
  },
];

export const projects: ProjectItem[] = [
  {
    title: "SchoolSync — School Management System",
    roleTag: "Backend & Full Stack",
    description:
      "A comprehensive full-stack school management platform built with Laravel 12. Features role-based dashboards for admins, teachers, and students covering class management, attendance tracking, grade recording, and real-time notifications.",
    techStack: [
      "PHP 8.4",
      "Laravel 12",
      "MySQL",
      "Tailwind CSS",
      "Blade",
      "Pusher",
      "Chart.js",
    ],
    features: [
      "Role-Based Access Control (Admin, Teacher, Student)",
      "Attendance & Grade Management with Relational Database Design",
      "Real-Time Notifications via Pusher & Analytics Dashboard",
    ],
    liveUrl: "",
    githubUrl: "",
    image: "",
  },
  {
    title: "Pato — Restaurant Landing Page",
    roleTag: "Frontend",
    description:
      "A polished, responsive restaurant landing page featuring an elegant multi-section design with smooth scroll navigation, an interactive food menu with category filtering, customer testimonials carousel, and a reservation section — built with HTML5, CSS3, and vanilla JavaScript.",
    techStack: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
    features: [
      "Interactive Menu with Category Filtering",
      "Testimonials Carousel & Image Gallery",
      "Responsive Multi-Section Layout & Reservation Form",
    ],
    liveUrl: "",
    githubUrl: "",
    image: "/projects/pato.jpg",
  },
  {
    title: "WordPress Websites & Customization Projects",
    roleTag: "CMS",
    description:
      "Designed and built responsive, user-friendly WordPress websites using Elementor, theme customization, and plugin management tools. Focused on clean layout structure, mobile responsiveness, and structured content workflows.",
    techStack: [
      "WordPress",
      "Elementor",
      "Theme Customization",
      "Plugin Management",
      "Responsive Design",
    ],
    features: [
      "Custom responsive pages built with Elementor",
      "Theme customization and plugin configuration",
      "Mobile-first responsive styling across all viewports",
    ],
    liveUrl: "",
    githubUrl: "",
    image: "",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    category: "Backend",
    items: [
      "PHP",
      "Laravel",
      "MySQL",
      "OOP",
      "SQL",
      "Database Design",
      "API Development",
    ],
  },
  {
    category: "Frontend",
    items: ["HTML5", "CSS3", "JavaScript", "Tailwind CSS"],
  },
  {
    category: "CMS",
    items: [
      "WordPress",
      "Elementor",
      "Theme Customization",
      "Plugin Management",
      "Responsive Website Development",
    ],
  },
  {
    category: "Tools",
    items: ["Git", "GitHub"],
  },
  {
    category: "Concepts",
    items: ["REST APIs", "MVC Architecture", "Authentication"],
  },
];

export const education = [
  {
    degree: "Bachelor's in Computer Science",
    institution: "Faculty of Computers & Information — Mansoura University",
    department: "Systems and Information",
    date: "2024 – 2028 (Expected)",
    description:
      "Currently in the third year, studying Systems and Information with a focus on software engineering, backend development, and database systems.",
  },
];

export const navLinks = [
  { name: "Home", href: "home" },
  { name: "About", href: "about" },
  { name: "Training", href: "training" },
  { name: "Projects", href: "projects" },
  { name: "Skills", href: "skills" },
  { name: "Contact", href: "contact" },
];
