"use client";

import { useState } from "react";
import { aboutMe, personalInfo } from "@/data/portfolio-data";
import Image from "next/image";
import { FaMapMarkerAlt } from "react-icons/fa";

export default function About() {
  const [imgError, setImgError] = useState(false);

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
          {/* Image */}
          <div className="flex justify-center">
            <div className="relative p-1.5 rounded-3xl bg-gradient-to-br from-cyan-400/40 via-cyan-500/10 to-purple-500/30 glow">
              <div className="relative w-72 h-72 sm:w-80 sm:h-80 rounded-2xl overflow-hidden bg-[#111111] group">
                {!imgError && personalInfo.profileImage ? (
                  <>
                    <Image
                      src={personalInfo.profileImage}
                      alt={personalInfo.fullName}
                      fill
                      sizes="(max-width: 640px) 288px, 320px"
                      className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      onError={() => setImgError(true)}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent pointer-events-none" />
                  </>
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 flex items-center justify-center">
                    <span className="text-7xl font-bold text-cyan-400/60">
                      {personalInfo.name.charAt(0)}
                    </span>
                  </div>
                )}
              </div>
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
    </section>
  );
}
