"use client";

import { useState } from "react";
import Image from "next/image";
import { trainings } from "@/data/portfolio-data";
import {
  FaCertificate,
  FaExternalLinkAlt,
  FaGraduationCap,
  FaMapMarkerAlt,
  FaTimes,
} from "react-icons/fa";

export default function Experience() {
  const [activeCertificate, setActiveCertificate] = useState<{
    title: string;
    image: string;
  } | null>(null);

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

        {/* Training Timeline (each training & certificate shown once) */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-px top-0 bottom-0 w-0.5 bg-cyan-400/20" />

          {trainings.map((item, index) => (
            <div
              key={index}
              className={`relative flex flex-col md:flex-row gap-8 mb-12 last:mb-0 ${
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
                        aria-label={`${item.organization} link`}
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
                        Student ID: {item.credentialId}
                      </span>
                    )}
                  </div>

                  {item.description && (
                    <p className="text-gray-400 text-sm leading-relaxed mb-4">
                      {item.description}
                    </p>
                  )}

                  {/* Certificate Preview & View Certificate Button */}
                  {item.certificateImage && (
                    <div className="mb-4 p-3 rounded-lg bg-white/[0.03] border border-white/10">
                      <div className="relative w-full h-44 rounded-md overflow-hidden mb-3 border border-white/10">
                        <Image
                          src={item.certificateImage}
                          alt={`${item.title} Certificate`}
                          fill
                          sizes="(max-width: 768px) 100vw, 450px"
                          className="object-cover"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveCertificate({
                            title: item.title,
                            image: item.certificateImage as string,
                          })
                        }
                        className="w-full py-2 px-4 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 border border-cyan-400/30 text-sm font-medium transition-colors flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <FaCertificate size={14} />
                        View Certificate
                      </button>
                    </div>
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
      </div>

      {/* Certificate Lightbox Modal */}
      {activeCertificate && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveCertificate(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#111111] border border-white/15 rounded-xl p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-white font-semibold text-sm sm:text-base">
                {activeCertificate.title}
              </h4>
              <button
                type="button"
                onClick={() => setActiveCertificate(null)}
                aria-label="Close certificate preview"
                className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <FaTimes size={16} />
              </button>
            </div>
            <div className="relative w-full aspect-[1600/1131] rounded-lg overflow-hidden bg-white">
              <Image
                src={activeCertificate.image}
                alt={activeCertificate.title}
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
