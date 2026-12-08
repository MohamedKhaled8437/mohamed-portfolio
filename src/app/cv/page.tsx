"use client";

import Link from "next/link";
import {
  personalInfo,
  skillGroups,
  projects,
  trainings,
  certificates,
  education,
} from "@/data/portfolio-data";

export default function CVPage() {
  const cleanUrl = (url: string) =>
    url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

  return (
    <div className="bg-gray-100 text-black min-h-screen py-8 print:bg-white print:py-0">
      {/* Print styles for strict 1-page ATS-friendly A4 output */}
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
          margin: 0.45in 0.5in;
        }
      `}</style>

      {/* Action Buttons (hidden on print) */}
      <div className="no-print fixed top-4 right-4 z-50 flex gap-2">
        <button
          onClick={() => window.print()}
          className="px-5 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors font-medium text-sm shadow-lg cursor-pointer"
        >
          Download PDF
        </button>
        <Link
          href="/"
          className="px-5 py-2 bg-white text-black border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium text-sm shadow-lg"
        >
          ← Portfolio
        </Link>
      </div>

      {/* ATS-Friendly 1-Page Sheet */}
      <main className="cv-page max-w-[794px] mx-auto bg-white px-10 py-8 shadow-md font-sans text-[#111111] leading-snug">
        {/* 1. Name + Professional Title */}
        <header className="text-center border-b border-black pb-2.5 mb-3">
          <h1 className="text-2xl font-bold tracking-tight text-black">
            {personalInfo.fullName}
          </h1>
          <p className="text-sm font-medium text-gray-800 mt-0.5">
            {personalInfo.title}
          </p>

          {/* 2. Contact Information (plain text for ATS readability) */}
          <p className="text-[11px] text-gray-700 mt-1.5 flex flex-wrap justify-center gap-x-2 gap-y-0.5">
            <span>{personalInfo.location}</span>
            <span>|</span>
            <a
              href={`tel:${personalInfo.phone}`}
              className="hover:underline text-gray-800"
            >
              {personalInfo.phone}
            </a>
            <span>|</span>
            <a
              href={`mailto:${personalInfo.email}`}
              className="hover:underline text-gray-800"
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
                  className="hover:underline text-gray-800"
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
                  className="hover:underline text-gray-800"
                >
                  {cleanUrl(personalInfo.github)}
                </a>
              </>
            )}
          </p>
        </header>

        {/* 3. Professional Summary */}
        <section className="mb-3">
          <h2 className="text-xs font-bold uppercase tracking-wider border-b border-black pb-0.5 mb-1.5">
            Professional Summary
          </h2>
          <p className="text-[11.5px] text-gray-800 leading-relaxed">
            {personalInfo.heroDescription}
          </p>
        </section>

        {/* 4. Technical Skills */}
        <section className="mb-3">
          <h2 className="text-xs font-bold uppercase tracking-wider border-b border-black pb-0.5 mb-1.5">
            Technical Skills
          </h2>
          <div className="space-y-1 text-[11.5px] text-gray-800">
            {skillGroups.map((group) => (
              <p key={group.category}>
                <span className="font-bold text-black">{group.category}: </span>
                <span>{group.items.join(", ")}</span>
              </p>
            ))}
          </div>
        </section>

        {/* 5. Projects */}
        <section className="mb-3">
          <h2 className="text-xs font-bold uppercase tracking-wider border-b border-black pb-0.5 mb-1.5">
            Projects
          </h2>
          <div className="space-y-2">
            {projects.map((project, index) => (
              <div key={index}>
                <div className="flex flex-wrap justify-between items-baseline gap-2">
                  <h3 className="text-[12px] font-bold text-black">
                    {project.title}
                  </h3>
                  <span className="text-[10.5px] text-gray-600">
                    {project.techStack.join(", ")}
                  </span>
                </div>
                <p className="text-[11px] text-gray-800 mt-0.5">
                  {project.description}
                </p>
                {project.features.length > 0 && (
                  <ul className="list-disc list-inside text-[11px] text-gray-800 mt-0.5 space-y-0.5">
                    {project.features.slice(0, 2).map((feature, fIdx) => (
                      <li key={fIdx}>{feature}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* 6. Training & Certifications */}
        <section className="mb-3">
          <h2 className="text-xs font-bold uppercase tracking-wider border-b border-black pb-0.5 mb-1.5">
            Training &amp; Certifications
          </h2>
          <div className="space-y-2">
            {trainings.map((item, index) => (
              <div key={index}>
                <div className="flex justify-between items-baseline gap-4">
                  <p className="text-[12px] font-bold text-black">
                    {item.title}{" "}
                    <span className="font-normal text-gray-700">
                      — {item.organization}
                    </span>
                  </p>
                  <span className="text-[11px] text-gray-700 whitespace-nowrap">
                    {item.date}
                  </span>
                </div>
                <p className="text-[11px] text-gray-800 mt-0.5">
                  {item.description}
                  {item.credentialId ? ` (Student ID: ${item.credentialId})` : ""}
                </p>
              </div>
            ))}
          </div>

          {certificates.length > 0 && (
            <div className="mt-1.5 pt-1 border-t border-gray-200">
              <p className="text-[11px] font-bold text-black mb-0.5">
                Certifications:
              </p>
              <ul className="list-disc list-inside text-[11px] text-gray-800 space-y-0.5">
                {certificates.map((cert, index) => (
                  <li key={index}>
                    <span className="font-semibold text-black">
                      {cert.name}
                    </span>{" "}
                    — {cert.issuer} ({cert.date})
                    {cert.credentialId ? ` | ID: ${cert.credentialId}` : ""}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>

        {/* 7. Education */}
        <section>
          <h2 className="text-xs font-bold uppercase tracking-wider border-b border-black pb-0.5 mb-1.5">
            Education
          </h2>
          {education.map((edu, index) => (
            <div key={index} className="flex justify-between items-start gap-4">
              <div>
                <p className="text-[12px] font-bold text-black">{edu.degree}</p>
                <p className="text-[11px] text-gray-800">{edu.institution}</p>
                <p className="text-[11px] text-gray-700">
                  Department: {edu.department} (Third Year)
                </p>
              </div>
              <p className="text-[11px] text-gray-700 whitespace-nowrap">
                {edu.date}
              </p>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}
