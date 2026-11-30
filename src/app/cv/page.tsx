"use client";

import {
  personalInfo,
  experiences,
  skills,
  education,
  projects,
  certificates,
} from "@/data/portfolio-data";

export default function CVPage() {
  return (
    <div className="bg-white text-black min-h-screen">
      {/* Print styles */}
      <style>{`
        @media print {
          body { margin: 0; padding: 0; }
          .no-print { display: none !important; }
          .cv-page { padding: 0 !important; }
        }
        @page { margin: 0.6in; size: A4; }
      `}</style>

      {/* Print Button */}
      <div className="no-print fixed top-4 right-4 z-50 flex gap-2">
        <button
          onClick={() => window.print()}
          className="px-6 py-2 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600 transition-colors font-medium text-sm shadow-lg"
        >
          📄 Download PDF
        </button>
        <a
          href="/"
          className="px-6 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors font-medium text-sm shadow-lg"
        >
          ← Portfolio
        </a>
      </div>

      <div className="cv-page max-w-[800px] mx-auto p-8 font-[system-ui]">
        {/* Header */}
        <div className="text-center mb-6 border-b-2 border-black pb-4">
          <h1 className="text-3xl font-bold tracking-wide mb-1">
            {personalInfo.fullName}
          </h1>
          <p className="text-lg text-gray-700 mb-3">{personalInfo.title}</p>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-1 text-sm text-gray-600">
            <span>✉ {personalInfo.email}</span>
            <span>📞 {personalInfo.phone}</span>
            <span>📍 {personalInfo.location}</span>
            {personalInfo.linkedin && (
              <span>🔗 {personalInfo.linkedin.replace("https://", "")}</span>
            )}
            {personalInfo.github && (
              <span>💻 {personalInfo.github.replace("https://", "")}</span>
            )}
          </div>
        </div>

        {/* Professional Experience */}
        {experiences.length > 0 && (
          <div className="mb-5">
            <h2 className="text-lg font-bold border-b border-black pb-1 mb-3">
              Professional Experience
            </h2>
            {experiences.map((exp, i) => (
              <div key={i} className="mb-3">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="font-bold">{exp.title}</span>
                    <span className="text-gray-700">, {exp.company}</span>
                  </div>
                  <div className="text-right text-sm text-gray-600 whitespace-nowrap ml-4">
                    <div>{exp.date}</div>
                    <div>{exp.location}</div>
                  </div>
                </div>
                {exp.description && (
                  <p className="text-sm text-gray-700 mt-1">
                    {exp.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Skills */}
        <div className="mb-5">
          <h2 className="text-lg font-bold border-b border-black pb-1 mb-3">
            Skills
          </h2>
          <p className="text-sm text-gray-700">
            {skills.map((s) => s.name).join(" | ")}
          </p>
        </div>

        {/* Education */}
        <div className="mb-5">
          <h2 className="text-lg font-bold border-b border-black pb-1 mb-3">
            Education
          </h2>
          {education.map((edu, i) => (
            <div key={i} className="flex justify-between items-start">
              <div>
                <p className="font-bold">{edu.degree}</p>
                <p className="text-sm text-gray-700">{edu.institution}</p>
                <p className="text-sm text-gray-600">
                  Department: {edu.department}
                </p>
              </div>
              <p className="text-sm text-gray-600 whitespace-nowrap ml-4">
                {edu.date}
              </p>
            </div>
          ))}
        </div>

        {/* Projects */}
        {projects.length > 0 && (
          <div className="mb-5">
            <h2 className="text-lg font-bold border-b border-black pb-1 mb-3">
              Projects
            </h2>
            {projects.map((project, i) => (
              <div key={i} className="mb-3">
                <p>
                  <span className="font-bold">{project.title}</span>
                  {project.liveUrl && (
                    <span className="text-sm text-blue-600 ml-1">
                      ({project.liveUrl})
                    </span>
                  )}
                </p>
                <p className="text-sm text-gray-700">{project.description}</p>
                <p className="text-xs text-gray-500 mt-1">
                  Tech: {project.techStack.join(", ")}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Certificates */}
        {certificates.length > 0 && (
          <div className="mb-5">
            <h2 className="text-lg font-bold border-b border-black pb-1 mb-3">
              Certificates
            </h2>
            {certificates.map((cert, i) => (
              <div key={i} className="text-sm">
                <span className="font-bold">{cert.name}</span>
                <span className="text-gray-600"> — issued by {cert.issuer}</span>
                {cert.date && (
                  <span className="text-gray-500"> ({cert.date})</span>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
