"use client";

import { useState } from "react";
import Image from "next/image";
import { personalInfo } from "@/data/portfolio-data";
import { FaGithub, FaLinkedin, FaFacebook, FaEnvelope } from "react-icons/fa";
import { HiDocumentText, HiArrowDown } from "react-icons/hi";

export default function Hero() {
  const [imgError, setImgError] = useState(false);

  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Background gradient effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/20 via-[#0a0a0a] to-purple-900/10" />
      <div className="absolute top-1/4 -left-32 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -right-32 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        {/* Profile Avatar */}
        {!imgError && personalInfo.profileImage && (
          <div className="mx-auto mb-6 w-28 h-28 md:w-32 md:h-32 rounded-full p-1 bg-gradient-to-br from-cyan-400 to-purple-500 glow fade-in-up">
            <div className="relative w-full h-full rounded-full overflow-hidden bg-[#0a0a0a]">
              <Image
                src={personalInfo.profileImage}
                alt={personalInfo.fullName}
                fill
                priority
                sizes="128px"
                className="object-cover object-top"
                onError={() => setImgError(true)}
              />
            </div>
          </div>
        )}

        {/* Greeting */}
        <p className="text-cyan-400 text-lg md:text-xl mb-3 fade-in-up">
          Hello! I&apos;m
        </p>

        {/* Name */}
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 fade-in-up">
          {personalInfo.name}
          <span className="cursor text-cyan-400">_</span>
        </h1>

        {/* Title */}
        <h2 className="text-xl md:text-2xl text-gray-400 mb-6 fade-in-up">
          {personalInfo.subtitle}
        </h2>

        {/* Description */}
        <p className="text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed fade-in-up">
          {personalInfo.heroDescription}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10 fade-in-up">
          <button
            onClick={scrollToContact}
            className="px-8 py-3 bg-cyan-500 hover:bg-cyan-600 text-black font-semibold rounded-lg transition-all hover:shadow-lg hover:shadow-cyan-500/25"
          >
            Contact Me
          </button>
          <a
            href="/cv"
            className="px-8 py-3 border border-cyan-500 text-cyan-400 hover:bg-cyan-500/10 font-semibold rounded-lg transition-all flex items-center justify-center gap-2"
          >
            <HiDownloadOrDocIcon />
            My CV
          </a>
        </div>

        {/* Social Links */}
        <div className="flex justify-center gap-6 mb-12 fade-in-up">
          {personalInfo.github && (
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-gray-400 hover:text-cyan-400 transition-colors"
            >
              <FaGithub size={24} />
            </a>
          )}
          {personalInfo.linkedin && (
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-gray-400 hover:text-cyan-400 transition-colors"
            >
              <FaLinkedin size={24} />
            </a>
          )}
          {personalInfo.facebook && (
            <a
              href={personalInfo.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="text-gray-400 hover:text-cyan-400 transition-colors"
            >
              <FaFacebook size={24} />
            </a>
          )}
          <a
            href={`mailto:${personalInfo.email}`}
            aria-label="Email"
            className="text-gray-400 hover:text-cyan-400 transition-colors"
          >
            <FaEnvelope size={24} />
          </a>
        </div>

        {/* Scroll indicator */}
        <button
          onClick={scrollToAbout}
          aria-label="Scroll to About"
          className="animate-bounce text-gray-500 hover:text-cyan-400 transition-colors"
        >
          <HiArrowDown size={28} />
        </button>
      </div>
    </section>
  );
}

function HiDownloadOrDocIcon() {
  return <HiDocumentText size={18} />;
}
