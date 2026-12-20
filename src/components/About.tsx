"use client";

import { useState } from "react";
import { aboutMe, personalInfo } from "@/data/portfolio-data";
import Image from "next/image";
import { FaExpandAlt, FaMapMarkerAlt, FaTimes } from "react-icons/fa";

export default function About() {
  const [imgError, setImgError] = useState(false);
  const [isPhotoOpen, setIsPhotoOpen] = useState(false);

  return (
    <section id="about" className="py-20">
      <div className="max-w-6xl mx-auto px-4">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="section-title">
            About <span>Me</span>
          </h2>
          <div className="w-20 h-1 bg-cyan-400 mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image (click to enlarge) */}
          <div className="flex justify-center">
            <div className="relative p-1.5 rounded-3xl bg-gradient-to-br from-cyan-400/40 via-cyan-500/10 to-purple-500/30 glow">
              {!imgError && personalInfo.profileImage ? (
                <button
                  type="button"
                  onClick={() => setIsPhotoOpen(true)}
                  aria-label="Enlarge profile photo"
                  className="relative block w-72 h-72 sm:w-80 sm:h-80 rounded-2xl overflow-hidden bg-[#111111] group cursor-pointer focus:outline-none focus:ring-2 focus:ring-cyan-400"
                >
                  <Image
                    src={personalInfo.profileImage}
                    alt={personalInfo.fullName}
                    fill
                    unoptimized
                    sizes="(max-width: 640px) 288px, 320px"
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    onError={() => setImgError(true)}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                  <span className="absolute bottom-3 right-3 px-3 py-1.5 rounded-full bg-black/70 border border-white/15 text-white text-xs font-medium flex items-center gap-1.5 opacity-90 group-hover:opacity-100 group-hover:border-cyan-400/50 group-hover:text-cyan-400 transition-all backdrop-blur-sm">
                    <FaExpandAlt size={11} />
                    View Photo
                  </span>
                </button>
              ) : (
                <div className="relative w-72 h-72 sm:w-80 sm:h-80 rounded-2xl overflow-hidden bg-gradient-to-br from-cyan-500/20 to-purple-500/20 flex items-center justify-center">
                  <span className="text-7xl font-bold text-cyan-400/60">
                    {personalInfo.name.charAt(0)}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Content */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-2">
              {personalInfo.fullName}
            </h3>
            <p className="text-cyan-400 font-medium mb-1">
              {personalInfo.title}
            </p>
            <p className="text-gray-500 text-sm flex items-center gap-1 mb-6">
              <FaMapMarkerAlt size={12} />
              {personalInfo.location}
            </p>

            <div className="space-y-4 text-gray-400 leading-relaxed mb-8">
              {aboutMe.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Highlights */}
            <div className="space-y-3">
              {aboutMe.highlights.map((highlight, index) => (
                <div
                  key={index}
                  className="text-gray-300 text-sm bg-white/5 rounded-lg px-4 py-2 border border-white/5"
                >
                  {highlight}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Photo Lightbox Modal */}
      {isPhotoOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setIsPhotoOpen(false)}
        >
          <div
            className="relative max-w-lg w-full bg-[#111111] border border-white/15 rounded-2xl p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-white font-semibold text-sm sm:text-base">
                {personalInfo.fullName}
              </h4>
              <button
                type="button"
                onClick={() => setIsPhotoOpen(false)}
                aria-label="Close photo preview"
                className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <FaTimes size={16} />
              </button>
            </div>
            <div className="relative w-full h-[75vh] max-h-[640px] rounded-xl overflow-hidden bg-black">
              <Image
                src="/profile-full.jpg"
                alt={personalInfo.fullName}
                fill
                unoptimized
                sizes="(max-width: 768px) 95vw, 512px"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
