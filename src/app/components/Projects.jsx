import { useState } from "react";
import { projects } from "../../data/portfolioData";

export function Projects() {
  const [expandedId, setExpandedId] = useState(null);

  const toggleDetails = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="projects" className="min-h-screen py-24 px-4 sm:px-6 relative z-10">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14">
          <div>
            <p className="font-pixel text-xs text-[#FFD700] mb-3 drop-shadow-[2px_2px_0_rgba(0,0,0,0.6)]">
              STAGE 01 // PLAYABLE RELEASES
            </p>
            <h2 className="text-white font-pixel text-2xl sm:text-4xl drop-shadow-[4px_4px_0_rgba(0,0,0,0.6)]">
              MY PROJECTS
            </h2>
          </div>

          <a
            href="https://tooslothfultocode.itch.io/"
            target="_blank"
            rel="noopener noreferrer"
            className="self-start md:self-auto bg-[#1d2130] text-[#FFD700] font-pixel text-xs px-5 py-3 border-4 border-black shadow-[6px_6px_0_0_rgba(0,0,0,0.45)] hover:bg-[#FFD700] hover:text-black transition-colors"
          >
            ALL GAMES ON ITCH.IO &rarr;
          </a>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project) => {
            const isExpanded = expandedId === project.id;
            return (
              <article
                key={project.id}
                className="pixel-panel pixel-panel-hover flex flex-col overflow-hidden"
              >
                {/* Cover Artwork Frame */}
                <div className="relative h-56 sm:h-64 bg-[#10131e] border-b-4 border-black overflow-hidden group">
                  <img
                    src={project.cover}
                    alt={`${project.title} cover art`}
                    className={`w-full h-full group-hover:scale-105 transition-transform duration-300 ${
                      project.coverClass || "object-cover object-center"
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />

                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2">
                    <span
                      className="font-pixel text-[10px] text-black px-2.5 py-1.5 border-2 border-black shadow-[3px_3px_0_0_rgba(0,0,0,0.45)]"
                      style={{ backgroundColor: project.badgeColor }}
                    >
                      {project.badge}
                    </span>

                    <span className="font-mono-clean text-xs font-bold bg-[#141827]/90 text-white px-2.5 py-1 border-2 border-black">
                      {project.period}
                    </span>
                  </div>

                  {/* Bottom Meta Overlay */}
                  <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-2">
                    <div>
                      <h3 className="text-white font-pixel text-base sm:text-lg drop-shadow-[3px_3px_0_rgba(0,0,0,0.85)]">
                        {project.title}
                      </h3>
                      <p className="text-gray-200 font-mono-clean text-xs mt-1">
                        {project.genre} &bull; {project.platform} &bull;{" "}
                        {project.teamSize}
                      </p>
                    </div>
                    {project.playableInBrowser && (
                      <span className="shrink-0 bg-[#4ADE80] text-black font-pixel text-[9px] px-2.5 py-1 border-2 border-black">
                        WEB PLAYABLE
                      </span>
                    )}
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 flex flex-col flex-1">
                  <p className="text-gray-200 font-mono-clean text-sm leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {/* Expandable Mechanics / Highlights */}
                  <div className="mb-5">
                    <button
                      type="button"
                      onClick={() => toggleDetails(project.id)}
                      className="font-pixel text-[10px] text-[#FFD700] hover:underline cursor-pointer mb-2"
                    >
                      {isExpanded
                        ? "- HIDE DESIGN HIGHLIGHTS"
                        : "+ VIEW DESIGN HIGHLIGHTS"}
                    </button>

                    {isExpanded && (
                      <ul className="mt-2 space-y-2.5 bg-[#141824] border-2 border-black p-4">
                        {project.highlights.map((item) => (
                          <li
                            key={item.title}
                            className="text-xs text-gray-300 font-mono-clean leading-relaxed flex items-start gap-2"
                          >
                            <span className="text-[#FFD700] font-bold mt-0.5 shrink-0">
                              &gt;
                            </span>
                            <span>
                              <strong className="text-white font-bold">
                                {item.title}:
                              </strong>{" "}
                              {item.detail}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="bg-[#2a3147] text-[#FFD700] font-mono-clean text-xs font-semibold px-2.5 py-1 border-2 border-black"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Links */}
                  <div className="mt-auto grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <a
                      href={project.itchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`text-center font-pixel text-xs px-4 py-3.5 pixel-btn ${
                        project.demoUrl ? "" : "sm:col-span-2"
                      } bg-[#FFD700] text-black`}
                    >
                      {project.playableInBrowser
                        ? "PLAY ON ITCH.IO"
                        : "VIEW ON ITCH.IO"}
                    </a>

                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-center font-pixel text-xs px-4 py-3.5 pixel-btn bg-white text-black"
                      >
                        WATCH DEMO
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
