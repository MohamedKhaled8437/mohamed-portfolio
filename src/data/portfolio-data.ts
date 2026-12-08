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
  description: string;
  tags: string[];
}

export interface ProjectItem {
  title: string;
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
  title: "Full Stack PHP Developer",
  subtitle: "Backend / Full Stack PHP Developer",
  heroDescription:
    "Full Stack PHP Developer and Computer Science student at Mansoura University, experienced in building web applications using PHP, Laravel, MySQL, and WordPress. Passionate about developing responsive, user-friendly websites and scalable backend solutions.",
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
    "I'm Mohamed Khaled, a third-year student at the Faculty of Computers & Information, Mansoura University, and a Full Stack PHP Developer.",
    "I have completed the Full Stack PHP training at NTI, gaining practical experience in PHP, Laravel, MySQL, and web application development.",
    "I also have hands-on experience with WordPress, building responsive websites and working with different website customization tools.",
    "I'm passionate about developing efficient web solutions, improving my technical skills, and gaining real-world experience through collaborative projects.",
  ],
  highlights: [
    "🎓 3rd Year — Faculty of Computers & Information, Mansoura University",
    "🏢 Department: Systems and Information",
    "📜 NTI Full Stack PHP Training — Completed",
    "🌐 Creativa WordPress with AI Training — Completed",
    "💻 Focused on Backend / Full Stack PHP & WordPress Development",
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
    description:
      "Completed an intensive 40-hour AI-Powered WordPress training program at Creativa Innovation Hub (operated by Visioneering). Gained hands-on experience building responsive websites, customizing themes and layouts with Elementor, and integrating AI-assisted workflows.",
    tags: ["WordPress", "Elementor", "AI Tools", "Responsive Design"],
  },
  {
    title: "Full Stack PHP Development Training",
    organization: "National Telecommunication Institute (NTI)",
    organizationUrl: "",
    date: "2025",
    location: "Mansoura, Egypt",
    description:
      "Completed an intensive Full Stack PHP training program covering PHP, Laravel, MySQL, and modern web development practices. Built web applications applying MVC architecture, RESTful APIs, authentication flows, and relational database design.",
    tags: ["PHP", "Laravel", "MySQL", "MVC Architecture", "REST APIs"],
  },
];

export const projects: ProjectItem[] = [
  {
    title: "SchoolSync — School Management System",
    description:
      "A comprehensive full-stack school management platform built with Laravel 12. Features role-based dashboards for admins, teachers, and students covering class management, attendance tracking, grade recording, and real-time notifications with a modern responsive UI.",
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
      "Attendance & Grade Management",
      "Real-Time Notifications via Pusher",
      "Analytics Dashboard with Chart.js",
      "Data Import/Export with Laravel Excel",
    ],
    liveUrl: "",
    githubUrl: "",
    image: "",
  },
  {
    title: "WordPress Websites & Customization Projects",
    description:
      "Designed and built responsive, user-friendly WordPress websites using Elementor and modern customization tools. Focused on clean layout structure, mobile responsiveness, content organization, and AI-assisted web workflows.",
    techStack: [
      "WordPress",
      "Elementor",
      "HTML5",
      "CSS3",
      "Responsive Design",
    ],
    features: [
      "Custom page layouts and visual sections built with Elementor",
      "Mobile-first responsive styling across desktop, tablet, and mobile",
      "Theme customization, plugin integration, and UI polish",
    ],
    liveUrl: "",
    githubUrl: "",
    image: "",
  },
  {
    title: "Pato — Restaurant Landing Page",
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
];

export const skillGroups: SkillGroup[] = [
  {
    category: "Backend",
    items: ["PHP", "Laravel", "MySQL"],
  },
  {
    category: "Frontend",
    items: ["HTML5", "CSS3", "JavaScript", "Tailwind CSS"],
  },
  {
    category: "CMS",
    items: ["WordPress", "Elementor"],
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
      "Currently in the third year, studying Systems and Information with a focus on software engineering, web development, and database systems.",
  },
];

export const certificates = [
  {
    name: "AI-Powered WordPress (40 Hours)",
    issuer: "Creativa Innovation Hub (ITIDA / TIEC)",
    date: "28 Oct 2026 – 22 Nov 2026",
    credentialId: "09672e5",
    url: "",
  },
  {
    name: "Full Stack PHP Development",
    issuer: "National Telecommunication Institute (NTI)",
    date: "2025",
    credentialId: "",
    url: "",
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
