"use client";

import { skills } from "@/data/portfolio-data";
import {
  FaDatabase,
  FaJs,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
  FaCode,
} from "react-icons/fa";
import {
  SiPhp,
  SiLaravel,
  SiTailwindcss,
  SiMysql,
} from "react-icons/si";

const iconMap: Record<string, React.ReactNode> = {
  PHP: <SiPhp size={28} />,
  Laravel: <SiLaravel size={28} />,
  MySQL: <SiMysql size={28} />,
  JavaScript: <FaJs size={28} />,
  HTML5: <FaHtml5 size={28} />,
  CSS3: <FaCss3Alt size={28} />,
  "Tailwind CSS": <SiTailwindcss size={28} />,
  "Git & GitHub": <FaGitAlt size={28} />,
  "REST APIs": <FaDatabase size={28} />,
  "Blade Templates": <FaCode size={28} />,
};

export default function Skills() {
  const categories = [...new Set(skills.map((s) => s.category))];

  return (
    <section id="skills" className="py-20 bg-white/[0.02]">
      <div className="max-w-6xl mx-auto px-4">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="section-title">
            My <span>Skills</span>
          </h2>
          <div className="w-20 h-1 bg-cyan-400 mx-auto mt-4 rounded-full" />
        </div>

        {/* Skills by Category */}
        {categories.map((category) => (
          <div key={category} className="mb-12">
            <h3 className="text-lg font-semibold text-cyan-400 mb-6 flex items-center gap-2">
              <span className="w-8 h-px bg-cyan-400/50" />
              {category}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {skills
                .filter((s) => s.category === category)
                .map((skill, index) => (
                  <div
                    key={index}
                    className="card p-4 flex items-center gap-4"
                  >
                    {/* Icon */}
                    <div className="text-cyan-400 flex-shrink-0">
                      {iconMap[skill.name] || <FaCode size={28} />}
                    </div>

                    {/* Info + Bar */}
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-white font-medium text-sm">
                          {skill.name}
                        </span>
                        <span className="text-cyan-400 text-xs">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="w-full bg-white/10 rounded-full h-1.5">
                        <div
                          className="h-1.5 rounded-full bg-gradient-to-r from-cyan-400 to-cyan-600 skill-bar"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
