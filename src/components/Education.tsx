"use client";

import { personalInfo, education } from "@/data/portfolio-data";
import { FaGraduationCap } from "react-icons/fa";

export default function Education() {
  return (
    <section id="education" className="py-20">
      <div className="max-w-6xl mx-auto px-4">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="section-title">
            <span>Education</span>
          </h2>
          <div className="w-20 h-1 bg-cyan-400 mx-auto mt-4 rounded-full" />
        </div>

        <div className="max-w-2xl mx-auto">
          {education.map((edu, index) => (
            <div key={index} className="card p-8 text-center">
              <div className="inline-flex p-4 bg-cyan-400/10 rounded-full text-cyan-400 mb-6">
                <FaGraduationCap size={32} />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">
                {edu.degree}
              </h3>
              <p className="text-cyan-400 font-medium mb-1">
                {edu.institution}
              </p>
              <p className="text-gray-400 text-sm mb-1">
                Department: {edu.department}
              </p>
              <p className="text-gray-500 text-sm mb-4">{edu.date}</p>
              <p className="text-gray-400 text-sm leading-relaxed">
                {edu.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
