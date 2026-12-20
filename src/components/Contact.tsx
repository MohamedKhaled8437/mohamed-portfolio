"use client";

import { personalInfo } from "@/data/portfolio-data";
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
  FaFacebook,
  FaInstagram,
} from "react-icons/fa";
import { HiPaperAirplane } from "react-icons/hi";
import { useState, FormEvent } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // mailto fallback
    const mailtoLink = `mailto:${personalInfo.email}?subject=Portfolio Contact from ${formData.name}&body=${encodeURIComponent(formData.message)}%0A%0AFrom: ${formData.email}`;
    window.open(mailtoLink);
  };

  return (
    <section id="contact" className="py-20">
      <div className="max-w-6xl mx-auto px-4">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="section-title">
            Get In <span>Touch</span>
          </h2>
          <div className="w-20 h-1 bg-cyan-400 mx-auto mt-4 rounded-full" />
          <p className="text-gray-400 mt-4 max-w-md mx-auto">
            Feel free to reach out if you have a project in mind, want to collaborate, or just want to say hello!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-6">
            <div className="card p-6 flex items-center gap-4">
              <div className="p-3 bg-cyan-400/10 rounded-lg text-cyan-400 flex-shrink-0">
                <FaEnvelope size={20} />
              </div>
              <div className="min-w-0">
                <p className="text-gray-400 text-sm">Email</p>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="text-white hover:text-cyan-400 transition-colors break-all text-sm sm:text-base"
                >
                  {personalInfo.email}
                </a>
              </div>
            </div>

            <div className="card p-6 flex items-center gap-4">
              <div className="p-3 bg-cyan-400/10 rounded-lg text-cyan-400">
                <FaPhone size={20} />
              </div>
              <div>
                <p className="text-gray-400 text-sm">Phone</p>
                <a
                  href={`tel:${personalInfo.phone}`}
                  className="text-white hover:text-cyan-400 transition-colors"
                >
                  {personalInfo.phone}
                </a>
              </div>
            </div>

            <div className="card p-6 flex items-center gap-4">
              <div className="p-3 bg-cyan-400/10 rounded-lg text-cyan-400">
                <FaMapMarkerAlt size={20} />
              </div>
              <div>
                <p className="text-gray-400 text-sm">Location</p>
                <p className="text-white">{personalInfo.location}</p>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 pt-4">
              {personalInfo.github && (
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 card text-gray-400 hover:text-cyan-400 transition-colors"
                >
                  <FaGithub size={22} />
                </a>
              )}
              {personalInfo.linkedin && (
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 card text-gray-400 hover:text-cyan-400 transition-colors"
                >
                  <FaLinkedin size={22} />
                </a>
              )}
              {personalInfo.facebook && (
                <a
                  href={personalInfo.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="p-3 card text-gray-400 hover:text-cyan-400 transition-colors"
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
                  className="p-3 card text-gray-400 hover:text-cyan-400 transition-colors"
                >
                  <FaInstagram size={22} />
                </a>
              )}
            </div>
          </div>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="text-gray-400 text-sm block mb-2">Name</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full px-4 py-3 bg-[#1a1a1a] border border-white/10 rounded-lg text-white focus:border-cyan-400 focus:outline-none transition-colors"
                placeholder="Your name"
              />
            </div>

            <div>
              <label className="text-gray-400 text-sm block mb-2">Email</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="w-full px-4 py-3 bg-[#1a1a1a] border border-white/10 rounded-lg text-white focus:border-cyan-400 focus:outline-none transition-colors"
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label className="text-gray-400 text-sm block mb-2">
                Message
              </label>
              <textarea
                required
                rows={5}
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                className="w-full px-4 py-3 bg-[#1a1a1a] border border-white/10 rounded-lg text-white focus:border-cyan-400 focus:outline-none transition-colors resize-none"
                placeholder="Tell me about your project..."
              />
            </div>

            <button
              type="submit"
              className="w-full px-8 py-3 bg-cyan-500 hover:bg-cyan-600 text-black font-semibold rounded-lg transition-all hover:shadow-lg hover:shadow-cyan-500/25 flex items-center justify-center gap-2"
            >
              <HiPaperAirplane size={18} className="rotate-90" />
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
