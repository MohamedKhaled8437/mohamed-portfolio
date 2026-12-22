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
  highlights?: string[];
  tags: string[];
}

export interface ProjectScreenshot {
  label: string;
  src: string;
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
  screenshots?: ProjectScreenshot[];
}

export const personalInfo = {
  name: "Mohamed Khaled",
  fullName: "Mohamed Khaled Hamed",
  title: "Full Stack PHP Developer | Backend-Focused",
  subtitle: "Full Stack PHP Developer | Backend-Focused",
  heroDescription:
    "Full Stack PHP Developer and Computers & Information student at Mansoura University, with hands-on experience in PHP, Laravel, Eloquent ORM, Middleware, and MySQL. Backend-focused, with a strong interest in building scalable web applications, RESTful APIs, and efficient database solutions.",
  email: "mohamedkhaled8437@gmail.com",
  phone: "+20 1018800983",
  location: "Mansoura, Egypt",
  portfolioUrl: "https://mohamed-portfolio-bice-seven.vercel.app",
  linkedin: "https://www.linkedin.com/in/mohamed-khaled-132558375",
  github: "https://github.com/MohamedKhaled8437",
  facebook: "https://www.facebook.com/mohamed.khaled.523038?locale=ar_AR",
  instagram: "https://www.instagram.com/mohamed_5ald_/",
  profileImage: "/profile.jpg",
};

export const aboutMe = {
  paragraphs: [
    "I'm Mohamed Khaled, a third-year student at the Faculty of Computers & Information, Mansoura University, and a Backend-focused Full Stack PHP Developer.",
    "I'm currently attending the 4-month Full Stack PHP training program at NTI (1 Oct 2026 – Jan 2027, 4 Months · In Progress), gaining practical experience in PHP, Laravel, Laravel Eloquent, custom Middleware, Laravel Queue Workers, MySQL, RESTful APIs, and relational database design.",
    "Additionally, I have supplementary knowledge of WordPress, Elementor, and website customization tools for building responsive websites.",
    "I'm passionate about developing efficient backend solutions, writing clean and scalable code, and gaining real-world experience through collaborative software projects.",
  ],
  highlights: [
    "🎓 3rd Year — Faculty of Computers & Information, Mansoura University",
    "🏢 Department of Systems and Information",
    "📜 NTI Full Stack PHP Training (1 Oct 2026 – Jan 2027 · 4 Months · In Progress)",
    "🌐 Creativa WordPress with AI Training (40 Hours) — Completed",
    "💻 Focused on Backend Development using PHP & Laravel.",
  ],
};

export const trainings: TrainingItem[] = [
  {
    title: "Full Stack PHP Development Trainee (4-Month Program)",
    organization: "National Telecommunication Institute (NTI)",
    organizationUrl: "",
    date: "1 Oct 2026 – Jan 2027 (4 Months · In Progress)",
    location: "Mansoura, Egypt",
    description:
      "Currently enrolled in a 4-month intensive Full Stack PHP training program (1 Oct 2026 – Jan 2027, In Progress) covering PHP, Laravel, Laravel Eloquent ORM, Middleware, Laravel Queue Workers, MySQL, and modern web development practices. Building web applications applying MVC architecture, RESTful APIs, authentication flows, and database design.",
    highlights: [
      "Developing backend modules with Laravel, Eloquent ORM relationships, custom route Middleware, and Queue Workers.",
      "Designing normalized MySQL schemas, implementing authentication flows, and building RESTful APIs.",
    ],
    tags: [
      "PHP",
      "Laravel",
      "Laravel Eloquent",
      "Middleware",
      "Laravel Queue Workers",
      "MySQL",
    ],
  },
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
    highlights: [
      "Built responsive e-commerce and business layouts using WordPress, Elementor, and theme customization.",
      "Configured plugins and applied AI-assisted workflows for content structuring and UI optimization.",
    ],
    tags: ["WordPress", "Elementor", "Theme Customization", "Responsive Design"],
  },
];

export const projects: ProjectItem[] = [
  {
    title: "HR & Payroll Management System",
    roleTag: "Backend & Full Stack",
    description:
      "Full-stack HR & Payroll web application built with Laravel 13, PHP 8.3+, Laravel Eloquent ORM, and custom RoleMiddleware. Manages employees, branches, departments, job titles, and monthly salary cycles with role-based access control, Excel (.xlsx) export, and Laravel Queue Workers for email payslips.",
    techStack: [
      "PHP 8.3+",
      "Laravel 13",
      "Laravel Eloquent",
      "Middleware",
      "Laravel Queue Workers",
      "PHPUnit",
      "MySQL / SQLite",
      "Bootstrap",
    ],
    features: [
      "Implemented custom RoleMiddleware and Laravel Eloquent relationships across 7 relational models",
      "Built an HR & Payroll Dashboard with workforce analytics, dynamic filtering, Excel (.xlsx) export, and queued email payslips verified with PHPUnit tests",
    ],
    liveUrl: "",
    githubUrl: "https://github.com/MohamedKhaled8437/hr-payroll-system",
    image: "/projects/hr-payroll.jpg",
    screenshots: [
      {
        label: "Executive HR & Payroll Dashboard",
        src: "/projects/hr-payroll.jpg",
      },
      {
        label: "Employees Directory & Filter",
        src: "/projects/hr-payroll-employees.jpg",
      },
      {
        label: "Monthly Salary & Payroll Editor",
        src: "/projects/hr-payroll-salaries.jpg",
      },
    ],
  },
  {
    title: "Pato — Restaurant Landing Page",
    roleTag: "Frontend",
    description:
      "Responsive multi-page restaurant website featuring an elegant layout with smooth scroll navigation, interactive menu filtering, reservation booking form, photo gallery, and testimonials carousel — built with HTML5, CSS3, Bootstrap, and JavaScript.",
    techStack: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "Responsive Design"],
    features: [
      "Interactive Menu with Category Filtering and Responsive Multi-Section Layout",
      "Table Reservation Form, Image Gallery, and Testimonials Carousel",
    ],
    liveUrl: "https://mohamedkhaled8437.github.io/pato-restaurant/",
    githubUrl: "https://github.com/MohamedKhaled8437/pato-restaurant",
    image: "/projects/pato.jpg",
  },
  {
    title: "Garderobe — WordPress E-Commerce Store",
    roleTag: "CMS",
    description:
      "Designed and built a responsive Arabic/English WordPress e-commerce storefront (Garderobe) using Elementor, theme customization, and WooCommerce plugin management. Features product showcases, category blocks, newsletter signup, and mobile-first styling.",
    techStack: [
      "WordPress",
      "Elementor",
      "Theme Customization",
      "Plugin Management",
      "Responsive Design",
    ],
    features: [
      "Custom responsive storefront pages built with Elementor and theme customization",
      "Product catalog, category filtering, and WooCommerce plugin setup",
    ],
    liveUrl: "",
    githubUrl: "",
    image: "/projects/wordpress.jpg",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    category: "Backend",
    items: [
      "PHP",
      "Laravel",
      "Laravel Eloquent",
      "Middleware",
      "Laravel Queue Workers",
      "MySQL",
      "OOP",
      "SQL",
      "Database Design",
      "API Development",
      "PHPUnit",
    ],
  },
  {
    category: "Frontend",
    items: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "Tailwind CSS"],
  },
  {
    category: "Concepts",
    items: ["REST APIs", "MVC Architecture", "Authentication"],
  },
  {
    category: "Tools",
    items: ["Git", "GitHub"],
  },
  {
    category: "CMS (Additional)",
    items: [
      "WordPress",
      "Elementor",
      "Theme Customization",
      "Plugin Management",
      "Responsive Website Development",
    ],
  },
];

export const education = [
  {
    degree: "Bachelor of Computers and Information",
    institution: "Faculty of Computers & Information — Mansoura University",
    department: "Department of Systems and Information",
    date: "2024 – 2028 (Expected Graduation: 2028)",
    description:
      "Currently in the third year in the Department of Systems and Information, focusing on software engineering, backend development, and database systems.",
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
