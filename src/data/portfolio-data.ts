// ============================================================
// 📝 PORTFOLIO DATA — Edit this file to update your portfolio
// ============================================================

export const personalInfo = {
  name: "Mohamed Khaled",
  fullName: "Mohamed Khaled Hamed",
  title: "Full Stack PHP Developer",
  subtitle: "Backend / Full Stack PHP Developer",
  email: "mohamedkhaled8437@gmail.com", // ← غيّر الإيميل بتاعك
  phone: "+20 1018800983", // ← غيّر رقمك
  location: "Mansoura, Egypt",
  linkedin: "https://linkedin.com/in/", // ← حط لينك LinkedIn بتاعك
  github: "https://github.com/", // ← حط لينك GitHub بتاعك
  facebook: "", // ← حط لينك Facebook بتاعك (اختياري)
  profileImage: "/profile.jpg", // ← حط صورتك في public/profile.jpg
};

export const aboutMe = {
  description: `A passionate Full Stack PHP Developer and third-year Computer Science student 
at Mansoura University. Specialized in building robust backend systems and 
full-stack web applications using Laravel and modern PHP practices. 
Completed intensive Full Stack PHP training at the National Telecommunication 
Institute (NTI), gaining hands-on experience in building scalable, 
production-ready applications. Always eager to learn new technologies 
and contribute to impactful projects.`,
  highlights: [
    "🎓 3rd Year — Faculty of Computers & Information, Mansoura University",
    "🏢 Department: Systems and Information",
    "📜 NTI Full Stack PHP Training — Completed",
    "💻 Focused on Backend / Full Stack PHP Development",
  ],
};

export const experiences = [
  {
    title: "Full Stack PHP Trainee",
    company: "National Telecommunication Institute (NTI)",
    companyUrl: "",
    date: "2025",
    location: "Mansoura, Egypt",
    description:
      "Completed an intensive Full Stack PHP training program covering PHP, Laravel, MySQL, and modern web development practices. Built multiple projects applying MVC architecture, RESTful APIs, authentication, and database design with a total in-depth technical training experience.",
    tags: ["PHP", "Laravel", "MySQL", "Full Stack"],
  },
];

export const projects = [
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
    liveUrl: "", // ← لو فيه لينك live
    githubUrl: "", // ← حط لينك GitHub
    image: "/projects/schoolsync.png", // ← حط screenshot في public/projects/
  },
  {
    title: "Pato — Restaurant Landing Page",
    description:
      "A polished, responsive restaurant landing page featuring an elegant multi-section design with smooth scroll navigation, an interactive food menu with category filtering, customer testimonials carousel, and a reservation section — all built with pure HTML, CSS, and vanilla JavaScript.",
    techStack: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
    features: [
      "Interactive Menu with Category Filtering",
      "Testimonials Carousel",
      "Responsive Multi-Section Layout",
      "Smooth Scroll Navigation",
      "Elegant Hero Section",
    ],
    liveUrl: "", // ← لو فيه لينك live
    githubUrl: "", // ← حط لينك GitHub
    image: "/projects/pato.png", // ← حط screenshot في public/projects/
  },
];

export const skills = [
  { name: "PHP", level: 90, category: "Backend" },
  { name: "Laravel", level: 85, category: "Backend" },
  { name: "MySQL", level: 85, category: "Backend" },
  { name: "JavaScript", level: 75, category: "Frontend" },
  { name: "HTML5", level: 90, category: "Frontend" },
  { name: "CSS3", level: 85, category: "Frontend" },
  { name: "Tailwind CSS", level: 80, category: "Frontend" },
  { name: "Git & GitHub", level: 80, category: "Tools" },
  { name: "REST APIs", level: 80, category: "Backend" },
  { name: "Blade Templates", level: 80, category: "Backend" },
];

export const education = [
  {
    degree: "Bachelor's in Computer Science",
    institution: "Faculty of Computers & Information — Mansoura University",
    department: "Systems and Information",
    date: "2022 – 2026 (Expected)",
    description:
      "Currently in the third year, studying systems and information with a focus on software engineering and database systems.",
  },
];

export const certificates = [
  {
    name: "Full Stack PHP Development",
    issuer: "National Telecommunication Institute (NTI)",
    date: "2025",
    url: "",
  },
];

export const navLinks = [
  { name: "Home", href: "home" },
  { name: "About", href: "about" },
  { name: "Experience", href: "experience" },
  { name: "Projects", href: "projects" },
  { name: "Skills", href: "skills" },
  { name: "Contact", href: "contact" },
];
