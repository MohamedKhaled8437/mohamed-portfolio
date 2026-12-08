"use client";

import { trainings, certificates } from "@/data/portfolio-data";
import {
  FaCertificate,
  FaExternalLinkAlt,
  FaGraduationCap,
  FaMapMarkerAlt,
} from "react-icons/fa";

export default function Experience() {
  return (
    <section id="training" className="py-20 bg-white/[0.02]">
      <div className="max-w-6xl mx-auto px-4">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="section-title">
            Training &amp; <span>Certifications</span>
          </h2>
          <div className="w-20 h-1 bg-cyan-400 mx-auto mt-4 rounded-full" />
        </div>

        {/* Training Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-px top-0 bottom-0 w-0.5 bg-cyan-400/20" />

          {trainings.map((item, index) => (
            <div
              key={index}
              className={`relative flex flex-col md:flex-row gap-8 mb-12 ${
                index % 2 === 0 ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Timeline dot */}
              <div className="absolute left-0 md:left-1/2 transform -translate-x-1/2 w-4 h-4 bg-cyan-400 rounded-full border-4 border-[#0a0a0a] z-10" />

              {/* Content */}
              <div
                className={`ml-8 md:ml-0 md:w-1/2 ${
                  index % 2 === 0 ? "md:pr-12" : "md:pl-12"
                }`}
              >
                <div className="card p-6">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2 text-cyan-400">
                      <FaGraduationCap size={15} />
                      <span className="text-sm font-medium">{item.date}</span>
                    </div>
                    {item.organizationUrl && (
                      <a
                        href={item.organizationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-500 hover:text-cyan-400 transition-colors"
                      >
                        <FaExternalLinkAlt size={12} />
                      </a>
                    )}
                  </div>

                  <h3 className="text-lg font-bold text-white mb-1">
                    {item.title}
                  </h3>
                  <p className="text-cyan-400/80 text-sm font-medium mb-1">
                    {item.organization}
                  </p>
                  <div className="flex flex-wrap items-center gap-3 text-gray-500 text-xs mb-3">
                    <span className="flex items-center gap-1">
                      <FaMapMarkerAlt size={10} />
                      {item.location}
                    </span>
                    {item.credentialId && (
                      <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-gray-400">
                        ID: {item.credentialId}
                      </span>
                    )}
                  </div>

                  {item.description && (
                    <p className="text-gray-400 text-sm leading-relaxed mb-4">
                      {item.description}
                    </p>
                  )}

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {item.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="text-xs px-2 py-1 rounded-full bg-cyan-400/10 text-cyan-400 border border-cyan-400/20"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Certifications Strip */}
        {certificates.length > 0 && (
          <div className="mt-8 grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {certificates.map((cert, index) => (
              <div
                key={index}
                className="card p-5 flex items-start gap-4 border-cyan-400/20"
              >
                <div className="p-3 rounded-lg bg-cyan-400/10 text-cyan-400 flex-shrink-0">
                  <FaCertificate size={20} />
                </div>
                <div>
                  <h4 className="text-white font-semibold text-sm mb-1">
                    {cert.name}
                  </h4>
                  <p className="text-cyan-400/80 text-xs mb-1">{cert.issuer}</p>
                  <div className="flex flex-wrap gap-2 text-gray-500 text-xs">
                    <span>{cert.date}</span>
                    {cert.credentialId && (
                      <span>• Student ID: {cert.credentialId}</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
