"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { navLinks, personalInfo } from "@/data/portfolio-data";
import { HiMenuAlt3, HiX, HiDownload } from "react-icons/hi";
import {
  FaLinkedin,
  FaGithub,
  FaFacebook,
  FaInstagram,
  FaEnvelope,
  FaTimes,
} from "react-icons/fa";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = navLinks.map((link) =>
        document.getElementById(link.href)
      );
      const scrollPos = window.scrollY + 100;

      sections.forEach((section, index) => {
        if (section) {
          const top = section.offsetTop;
          const height = section.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(navLinks[index].href);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsProfileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.getElementById(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsOpen(false);
  };

  return (
    <>
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#0a0a0a]/90 backdrop-blur-md shadow-lg shadow-black/20"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Top-left Avatar + Name Button (opens Profile Quick Card) */}
            <button
              type="button"
              onClick={() => setIsProfileOpen(true)}
              aria-label="Open profile card"
              title={personalInfo.fullName}
              className="group flex items-center gap-3.5 cursor-pointer focus:outline-none"
            >
              <span className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden ring-2 ring-cyan-400/50 group-hover:ring-cyan-400 group-hover:scale-105 transition-all flex-shrink-0">
                <Image
                  src={personalInfo.profileImage}
                  alt={personalInfo.fullName}
                  fill
                  unoptimized
                  sizes="56px"
                  className="object-cover object-top"
                />
              </span>
              <span className="text-lg sm:text-xl font-bold text-white group-hover:text-cyan-400 transition-colors whitespace-nowrap">
                {personalInfo.name}
              </span>
            </button>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollToSection(link.href)}
                  className={`text-sm font-medium transition-colors animated-underline cursor-pointer ${
                    activeSection === link.href
                      ? "text-cyan-400"
                      : "text-gray-300 hover:text-white"
                  }`}
                >
                  {link.name}
                </button>
              ))}
            </div>

            {/* Mobile menu button */}
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
              className="md:hidden text-white hover:text-cyan-400 transition-colors cursor-pointer"
            >
              {isOpen ? <HiX size={24} /> : <HiMenuAlt3 size={24} />}
            </button>
          </div>

          {/* Mobile Nav */}
          {isOpen && (
            <div className="md:hidden bg-[#0a0a0a]/95 backdrop-blur-md rounded-lg mt-2 p-4 border border-white/10">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollToSection(link.href)}
                  className={`block w-full text-left py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
                    activeSection === link.href
                      ? "text-cyan-400 bg-cyan-400/10"
                      : "text-gray-300 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {link.name}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Profile Quick-Card Modal (matches reference card design) */}
      {isProfileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Profile quick card"
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setIsProfileOpen(false)}
        >
          <div
            className="relative w-full max-w-2xl bg-[#0f0f10] border border-white/15 rounded-2xl p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setIsProfileOpen(false)}
              aria-label="Close profile card"
              className="absolute top-4 right-4 p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <FaTimes size={16} />
            </button>

            <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
              {/* Circular Portrait */}
              <div className="relative w-32 h-32 sm:w-36 sm:h-36 rounded-full overflow-hidden ring-2 ring-cyan-400/40 flex-shrink-0 shadow-lg">
                <Image
                  src={personalInfo.profileImage}
                  alt={personalInfo.fullName}
                  fill
                  unoptimized
                  sizes="144px"
                  className="object-cover object-top"
                />
              </div>

              {/* Info + CV Pill + Socials + Email */}
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 mb-1">
                  <h3 className="text-xl sm:text-2xl font-bold text-white">
                    {personalInfo.fullName}
                  </h3>
                  <Link
                    href="/cv"
                    onClick={() => setIsProfileOpen(false)}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 hover:bg-cyan-500 hover:text-black text-white text-xs font-semibold border border-white/15 transition-colors"
                  >
                    CV
                    <HiDownload size={13} />
                  </Link>
                </div>

                <p className="text-gray-400 text-sm mb-4">
                  {personalInfo.title}
                </p>

                {/* Social Icons */}
                <div className="flex items-center justify-center sm:justify-start gap-4 mb-4">
                  {personalInfo.linkedin && (
                    <a
                      href={personalInfo.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn"
                      className="text-[#0A66C2] hover:scale-110 transition-transform"
                    >
                      <FaLinkedin size={22} />
                    </a>
                  )}
                  {personalInfo.github && (
                    <a
                      href={personalInfo.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub"
                      className="text-white hover:text-cyan-400 hover:scale-110 transition-all"
                    >
                      <FaGithub size={22} />
                    </a>
                  )}
                  {personalInfo.facebook && (
                    <a
                      href={personalInfo.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Facebook"
                      className="text-[#1877F2] hover:scale-110 transition-transform"
                    >
                      <FaFacebook size={22} />
                    </a>
                  )}
                  {personalInfo.instagram && (
                    <a
                      href={personalInfo.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Instagram"
                      className="text-[#E4405F] hover:scale-110 transition-transform"
                    >
                      <FaInstagram size={22} />
                    </a>
                  )}
                </div>

                {/* Get In Touch Email */}
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="inline-flex items-center gap-2 text-xs sm:text-sm text-gray-300 hover:text-cyan-400 transition-colors sm:whitespace-nowrap break-all sm:break-normal"
                >
                  <FaEnvelope size={14} className="text-cyan-400 flex-shrink-0" />
                  <span>Get In Touch : {personalInfo.email}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
