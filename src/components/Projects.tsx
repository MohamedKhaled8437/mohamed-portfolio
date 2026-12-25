"use client";

import { useState, useEffect } from "react";
import { projects, ProjectItem } from "@/data/portfolio-data";
import {
  FaCode,
  FaExternalLinkAlt,
  FaGithub,
  FaImages,
  FaTimes,
} from "react-icons/fa";
import Image from "next/image";

export default function Projects() {
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});
  const [galleryProject, setGalleryProject] = useState<ProjectItem | null>(null);
  const [activeShotIndex, setActiveShotIndex] = useState(0);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setGalleryProject(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const openGallery = (project: ProjectItem) => {
    setGalleryProject(project);
    setActiveShotIndex(0);
  };

  return (
    <section id="projects" className="py-20">
      <div className="max-w-6xl mx-auto px-4">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="section-title">
            My <span>Projects</span>
          </h2>
          <div className="w-20 h-1 bg-cyan-400 mx-auto mt-4 rounded-full" />
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => {
            const hasImage = Boolean(project.image) && !failedImages[index];
            const shotCount = project.screenshots?.length ?? 0;

            return (
              <div
                key={index}
                className="card overflow-hidden group flex flex-col"
              >
                {/* Project Image */}
                <div className="relative h-52 bg-gradient-to-br from-cyan-950/50 via-[#141414] to-purple-950/40 overflow-hidden border-b border-white/5">
                  {hasImage ? (
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [index]: true }))
                      }
                    />
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.14),transparent_60%)]">
                      <div className="w-12 h-12 rounded-xl bg-cyan-400/10 border border-cyan-400/25 flex items-center justify-center text-cyan-400 mb-3">
                        <FaCode size={22} />
                      </div>
                      <span className="text-sm font-semibold text-white/90">
                        {project.title.split("-")[0].trim()}
                      </span>
                      <span className="text-xs text-cyan-400/70 mt-1">
                        {project.techStack.slice(0, 3).join(" • ")}
                      </span>
                    </div>
                  )}

                  {/* Role Focus Badge */}
                  {project.roleTag && (
                    <span className="absolute top-3 left-3 z-10 text-[11px] font-medium px-2.5 py-1 rounded-full bg-black/75 text-cyan-400 border border-cyan-400/30 backdrop-blur-sm">
                      {project.roleTag}
                    </span>
                  )}

                  {/* Overlay links */}
                  {(project.liveUrl || project.githubUrl || shotCount > 1) && (
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3 z-10">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} Live Demo`}
                          className="p-3 bg-cyan-500 rounded-full text-black hover:bg-cyan-400 transition-colors"
                        >
                          <FaExternalLinkAlt size={16} />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} GitHub`}
                          className="p-3 bg-white rounded-full text-black hover:bg-gray-200 transition-colors"
                        >
                          <FaGithub size={16} />
                        </a>
                      )}
                      {shotCount > 1 && (
                        <button
                          type="button"
                          onClick={() => openGallery(project)}
                          aria-label={`View ${project.title} screenshots`}
                          className="p-3 bg-cyan-500 rounded-full text-black hover:bg-cyan-400 transition-colors cursor-pointer"
                        >
                          <FaImages size={16} />
                        </button>
                      )}
                    </div>
                  )}
                </div>

                {/* Project Info */}
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-lg font-bold text-white mb-2">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {/* Features */}
                  <div className="mb-4 flex-1">
                    <ul className="space-y-1.5">
                      {project.features.map((feature, fIndex) => (
                        <li
                          key={fIndex}
                          className="text-gray-400 text-xs flex items-start gap-2"
                        >
                          <span className="text-cyan-400 mt-0.5">▹</span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Quick Action Links Row */}
                  {(project.githubUrl || project.liveUrl || shotCount > 1) && (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white border border-white/10 transition-colors"
                        >
                          <FaGithub size={13} />
                          GitHub
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 border border-cyan-400/30 transition-colors"
                        >
                          <FaExternalLinkAlt size={11} />
                          Live Demo
                        </a>
                      )}
                      {shotCount > 1 && (
                        <button
                          type="button"
                          onClick={() => openGallery(project)}
                          className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 border border-cyan-400/30 transition-colors cursor-pointer"
                        >
                          <FaImages size={12} />
                          Screenshots ({shotCount})
                        </button>
                      )}
                    </div>
                  )}

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 pt-3 border-t border-white/5">
                    {project.techStack.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="text-xs px-2.5 py-1 rounded-md bg-cyan-400/10 text-cyan-400 border border-cyan-400/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Screenshots Gallery Modal */}
      {galleryProject && galleryProject.screenshots && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${galleryProject.title} screenshots`}
          className="fixed inset-0 z-[60] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setGalleryProject(null)}
        >
          <div
            className="relative max-w-4xl w-full max-h-[90vh] overflow-y-auto bg-[#111111] border border-white/15 rounded-2xl p-4 sm:p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 mb-3">
              <div>
                <h4 className="text-white font-semibold text-base">
                  {galleryProject.title}
                </h4>
                <p className="text-cyan-400 text-xs mt-0.5">
                  {galleryProject.screenshots[activeShotIndex]?.label}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setGalleryProject(null)}
                aria-label="Close screenshots modal"
                className="relative z-10 p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <FaTimes size={16} />
              </button>
            </div>

            <div className="relative w-full h-[55vh] max-h-[480px] rounded-xl overflow-hidden bg-black border border-white/10 mb-3">
              <Image
                src={galleryProject.screenshots[activeShotIndex]?.src || ""}
                alt={galleryProject.screenshots[activeShotIndex]?.label || ""}
                fill
                unoptimized
                sizes="(max-width: 1024px) 95vw, 896px"
                className="object-contain"
              />
            </div>

            <div className="flex flex-wrap gap-2 justify-center">
              {galleryProject.screenshots.map((shot, idx) => (
                <button
                  key={shot.src}
                  type="button"
                  onClick={() => setActiveShotIndex(idx)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                    idx === activeShotIndex
                      ? "bg-cyan-500 text-black border-cyan-400"
                      : "bg-white/5 text-gray-300 border-white/10 hover:bg-white/10"
                  }`}
                >
                  {shot.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
