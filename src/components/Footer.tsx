"use client";

import { personalInfo } from "@/data/portfolio-data";
import { FaGithub, FaLinkedin, FaFacebook, FaHeart } from "react-icons/fa";
import { useEffect, useState } from "react";

export default function Footer() {
  const [year, setYear] = useState(2026);
  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="py-8 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Left */}
          <p className="text-gray-500 text-sm">
            © {year}{" "}
            <span className="text-white">{personalInfo.name}</span>. All rights
            reserved.
          </p>

          {/* Center */}
          <p className="text-gray-500 text-sm flex items-center gap-1">
            Built with <FaHeart className="text-cyan-400" size={12} /> using
            Next.js & Tailwind CSS
          </p>

          {/* Social */}
          <div className="flex gap-4">
            {personalInfo.github && (
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-cyan-400 transition-colors"
              >
                <FaGithub size={18} />
              </a>
            )}
            {personalInfo.linkedin && (
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-cyan-400 transition-colors"
              >
                <FaLinkedin size={18} />
              </a>
            )}
            {personalInfo.facebook && (
              <a
                href={personalInfo.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-cyan-400 transition-colors"
              >
                <FaFacebook size={18} />
              </a>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
