"use client";

import Link from "next/link";
import {
  personalInfo,
  skillGroups,
  projects,
  trainings,
  education,
} from "@/data/portfolio-data";

export default function CVPage() {
  const cleanUrl = (url: string) =>
    url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

  return (
    <div className="bg-gray-100 text-black min-h-screen py-8 print:bg-white print:py-0">
      {/* Print styles for strict 1-page ATS-friendly A4 extractable-text PDF */}
      <style>{`
        .cv-page section {
          padding: 0 !important;
        }
        @media print {
          html, body {
            background: #ffffff !important;
            margin: 0 !important;
            padding: 0 !important;
          }
          .no-print {
            display: none !important;
          }
          .cv-page {
            box-shadow: none !important;
            margin: 0 !important;
            padding: 0 !important;
            max-width: 100% !important;
          }
        }
        @page {
          size: A4;
          margin: 0.42in 0.48in;
        }
      `}</style>

      {/* Action Buttons (hidden on print) */}
      <div className="no-print fixed top-4 right-4 z-50 flex gap-2">
        <a
          href="/cv.pdf"
          download="Mohamed_Khaled_Hamed_CV.pdf"
          className="px-5 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition-colors font-medium text-sm shadow-lg"
        >
          Download Text PDF
        </a>
        <button
          onClick={() => window.print()}
          className="px-5 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors font-medium text-sm shadow-lg cursor-pointer"
        >
          Print / Save PDF
        </button>
        <Link
          href="/"
          className="px-5 py-2 bg-white text-black border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium text-sm shadow-lg"
        >
          ← Portfolio
        </Link>
      </div>

      {/* ATS-Friendly 1-Page Sheet (pure extractable text, single column, no icons/tables) */}
      <main className="cv-page max-w-[794px] mx-auto bg-white px-9 py-7 shadow-md font-sans text-[#111111] leading-snug">
        {/* 1. Name + Professional Title */}
        <header className="text-center border-b border-black pb-2 mb-2.5">
          <h1 className="text-2xl font-bold tracking-tight text-black">
            {personalInfo.fullName}
          </h1>
          <p className="text-[13px] font-semibold text-gray-800 mt-0.5">
            {personalInfo.title}
          </p>

          {/* 2. Contact Information (plain text + links) */}
          <p className="text-[10.5px] text-gray-800 mt-1 flex flex-wrap justify-center gap-x-1.5 gap-y-0.5">
            <span>{personalInfo.location}</span>
            <span>|</span>
            <a href={`tel:${personalInfo.phone}`} className="hover:underline">
              {personalInfo.phone}
            </a>
            <span>|</span>
            <a
              href={`mailto:${personalInfo.email}`}
              className="hover:underline"
            >
              {personalInfo.email}
            </a>
            {personalInfo.linkedin && (
              <>
                <span>|</span>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  {cleanUrl(personalInfo.linkedin)}
                </a>
              </>
            )}
            {personalInfo.github && (
              <>
                <span>|</span>
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  {cleanUrl(personalInfo.github)}
                </a>
              </>
            )}
            {personalInfo.portfolioUrl && (
              <>
                <span>|</span>
                <a
                  href={personalInfo.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  Portfolio: {cleanUrl(personalInfo.portfolioUrl)}
                </a>
              </>
            )}
          </p>
        </header>

        {/* 3. Professional Summary */}
        <section className="mb-2.5">
          <h2 className="text-[11px] font-bold uppercase tracking-wider border-b border-black pb-0.5 mb-1">
            Professional Summary
          </h2>
          <p className="text-[11px] text-gray-800 leading-normal">
            {personalInfo.heroDescription}
          </p>
        </section>

        {/* 4. Technical Skills */}
        <section className="mb-2.5">
          <h2 className="text-[11px] font-bold uppercase tracking-wider border-b border-black pb-0.5 mb-1">
            Technical Skills
          </h2>
          <div className="space-y-0.5 text-[11px] text-gray-800">
            {skillGroups.map((group) => (
              <p key={group.category}>
                <span className="font-bold text-black">{group.category}: </span>
                <span>{group.items.join(", ")}</span>
              </p>
            ))}
          </div>
        </section>

        {/* 5. Experience & Training */}
        <section className="mb-2.5">
          <h2 className="text-[11px] font-bold uppercase tracking-wider border-b border-black pb-0.5 mb-1">
            Experience &amp; Training
          </h2>
          <div className="space-y-1.5">
            {trainings.map((item, index) => (
              <div key={index}>
                <div className="flex justify-between items-baseline gap-4">
                  <p className="text-[11.5px] font-bold text-black">
                    {item.title}{" "}
                    <span className="font-normal text-gray-800">
                      - {item.organization} ({item.location})
                    </span>
                  </p>
                  <span className="text-[10.5px] text-gray-700 whitespace-nowrap">
                    {item.date}
                  </span>
                </div>
                {item.highlights && item.highlights.length > 0 ? (
                  <ul className="list-disc list-inside text-[10.5px] text-gray-800 mt-0.5 space-y-0.5">
                    {item.highlights.map((bullet, bIdx) => (
                      <li key={bIdx}>
                        {bullet}
                        {bIdx === 0 && item.credentialId
                          ? ` (Credential ID: ${item.credentialId})`
                          : ""}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-[10.5px] text-gray-800 mt-0.5">
                    {item.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* 6. Projects (with GitHub & Live Demo links) */}
        <section className="mb-2.5">
          <h2 className="text-[11px] font-bold uppercase tracking-wider border-b border-black pb-0.5 mb-1">
            Projects
          </h2>
          <div className="space-y-1.5">
            {projects.map((project, index) => (
              <div key={index}>
                <div className="flex flex-wrap justify-between items-baseline gap-2">
                  <h3 className="text-[11.5px] font-bold text-black">
                    {project.title}
                  </h3>
                  <span className="text-[10px] text-gray-700">
                    {project.techStack.join(", ")}
                  </span>
                </div>
                <p className="text-[10.5px] text-gray-800 mt-0.5">
                  {project.description}
                </p>
                {project.features.length > 0 && (
                  <ul className="list-disc list-inside text-[10.5px] text-gray-800 mt-0.5 space-y-0.5">
                    {project.features.slice(0, 2).map((feature, fIdx) => (
                      <li key={fIdx}>{feature}</li>
                    ))}
                  </ul>
                )}
                {(project.githubUrl || project.liveUrl) && (
                  <p className="text-[10px] text-gray-700 mt-0.5">
                    {project.githubUrl && (
                      <span>
                        GitHub:{" "}
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline"
                        >
                          {cleanUrl(project.githubUrl)}
                        </a>
                      </span>
                    )}
                    {project.githubUrl && project.liveUrl && <span> | </span>}
                    {project.liveUrl && (
                      <span>
                        Live Demo:{" "}
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline"
                        >
                          {cleanUrl(project.liveUrl)}
                        </a>
                      </span>
                    )}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* 7. Education */}
        <section>
          <h2 className="text-[11px] font-bold uppercase tracking-wider border-b border-black pb-0.5 mb-1">
            Education
          </h2>
          {education.map((edu, index) => (
            <div key={index} className="flex justify-between items-start gap-4">
              <div>
                <p className="text-[11.5px] font-bold text-black">
                  {edu.degree}
                </p>
                <p className="text-[10.5px] text-gray-800">{edu.institution}</p>
                <p className="text-[10.5px] text-gray-700">
                  Department: {edu.department} (Third Year)
                </p>
              </div>
              <p className="text-[10.5px] text-gray-700 whitespace-nowrap">
                {edu.date}
              </p>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}
