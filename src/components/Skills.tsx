"use client";

import { skillGroups } from "@/data/portfolio-data";
import {
  FaJs,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
  FaGithub,
  FaWordpress,
  FaElementor,
  FaServer,
  FaLayerGroup,
  FaLock,
  FaCode,
  FaDatabase,
  FaCubes,
  FaPaintBrush,
  FaPlug,
  FaMobileAlt,
  FaShieldAlt,
  FaBootstrap,
  FaCheckCircle,
  FaTasks,
} from "react-icons/fa";
import { SiPhp, SiLaravel, SiTailwindcss, SiMysql } from "react-icons/si";

const iconMap: Record<string, React.ReactNode> = {
  PHP: <SiPhp size={22} />,
  Laravel: <SiLaravel size={22} />,
  "Laravel Eloquent": <FaDatabase size={20} />,
  Middleware: <FaShieldAlt size={20} />,
  "Laravel Queue Workers": <FaTasks size={20} />,
  MySQL: <SiMysql size={22} />,
  OOP: <FaCubes size={20} />,
  SQL: <FaDatabase size={20} />,
  "Database Design": <FaDatabase size={20} />,
  "API Development": <FaServer size={20} />,
  PHPUnit: <FaCheckCircle size={20} />,
  HTML5: <FaHtml5 size={22} />,
  CSS3: <FaCss3Alt size={22} />,
  JavaScript: <FaJs size={22} />,
  Bootstrap: <FaBootstrap size={22} />,
  "Tailwind CSS": <SiTailwindcss size={22} />,
  WordPress: <FaWordpress size={22} />,
  Elementor: <FaElementor size={22} />,
  "Theme Customization": <FaPaintBrush size={20} />,
  "Plugin Management": <FaPlug size={20} />,
  "Responsive Website Development": <FaMobileAlt size={20} />,
  Git: <FaGitAlt size={22} />,
  GitHub: <FaGithub size={22} />,
  "REST APIs": <FaServer size={20} />,
  "MVC Architecture": <FaLayerGroup size={20} />,
  Authentication: <FaLock size={20} />,
};

export default function Skills() {
  return (
    <section id="skills" className="py-20 bg-white/[0.02]">
      <div className="max-w-6xl mx-auto px-4">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="section-title">
            Technical <span>Skills</span>
          </h2>
          <div className="w-20 h-1 bg-cyan-400 mx-auto mt-4 rounded-full" />
        </div>

        {/* Grouped Skills without percentages */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((group) => (
            <div key={group.category} className="card p-6">
              <h3 className="text-lg font-semibold text-cyan-400 mb-5 flex items-center gap-2">
                <span className="w-6 h-0.5 bg-cyan-400/60 rounded-full" />
                {group.category}
              </h3>

              <div className="flex flex-wrap gap-3">
                {group.items.map((skill) => (
                  <div
                    key={skill}
                    className="flex items-center gap-2.5 px-3.5 py-2 rounded-lg bg-white/[0.04] border border-white/10 hover:border-cyan-400/40 hover:bg-cyan-400/5 transition-colors"
                  >
                    <span className="text-cyan-400 flex-shrink-0">
                      {iconMap[skill] || <FaCode size={20} />}
                    </span>
                    <span className="text-white text-sm font-medium">
                      {skill}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
