import {
  profile,
  skillGroups,
  certifications,
} from "../../data/portfolioData";

export function About() {
  return (
    <section id="about" className="min-h-screen py-24 px-4 sm:px-6 relative z-10">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-14">
          <p className="font-pixel text-xs text-[#FFD700] mb-3 drop-shadow-[2px_2px_0_rgba(0,0,0,0.6)]">
            STAGE 02 // CHARACTER PROFILE
          </p>
          <h2 className="text-white font-pixel text-2xl sm:text-4xl drop-shadow-[4px_4px_0_rgba(0,0,0,0.6)]">
            ABOUT ME
          </h2>
        </div>

        {/* Top Row: Introduction + Education & Skills */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10">
          {/* Introduction & Education */}
          <div className="lg:col-span-7 space-y-8">
            <div className="pixel-panel p-6 sm:p-8">
              <div className="flex items-center justify-between flex-wrap gap-2 mb-5 pb-4 border-b-2 border-white/10">
                <h3 className="font-pixel text-sm sm:text-base text-[#FFD700]">
                  PLAYER BIO
                </h3>
                <span className="font-mono-clean text-xs text-gray-300 bg-[#141824] px-3 py-1 border-2 border-black">
                  {profile.location}
                </span>
              </div>

              <div className="space-y-4">
                {profile.introduction.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-gray-200 font-mono-clean text-sm leading-relaxed"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            {/* Education Card */}
            <div className="pixel-panel p-6 sm:p-8">
              <div className="flex items-center justify-between flex-wrap gap-2 mb-4 pb-3 border-b-2 border-white/10">
                <h3 className="font-pixel text-sm sm:text-base text-[#4ADE80]">
                  EDUCATION
                </h3>
                <span className="font-pixel text-[10px] bg-[#4ADE80] text-black px-2.5 py-1 border-2 border-black">
                  {profile.period}
                </span>
              </div>

              <h4 className="text-white font-mono-clean text-base sm:text-lg font-bold mb-1">
                {profile.university}
              </h4>
              <p className="text-gray-300 font-mono-clean text-sm mb-3">
                Major: {profile.major}
              </p>
              <div className="inline-flex items-center gap-3 bg-[#141824] border-2 border-black px-4 py-2">
                <span className="font-pixel text-[10px] text-gray-400">
                  CUMULATIVE GPA
                </span>
                <span className="font-pixel text-xs text-[#FFD700]">
                  {profile.gpa}
                </span>
              </div>
            </div>
          </div>

          {/* Skills Column */}
          <div className="lg:col-span-5 space-y-6">
            {skillGroups.map((group) => (
              <div key={group.category} className="pixel-panel p-6">
                <div className="flex items-center gap-3 mb-3">
                  <span
                    className="w-3.5 h-3.5 border-2 border-black inline-block shrink-0"
                    style={{ backgroundColor: group.accent }}
                  />
                  <h3 className="font-pixel text-xs sm:text-sm text-white">
                    {group.category}
                  </h3>
                </div>
                <p className="text-gray-300 font-mono-clean text-xs sm:text-sm leading-relaxed mb-4">
                  {group.summary}
                </p>
                <div className="flex flex-wrap gap-2">
                  {group.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-[#141824] text-gray-100 font-mono-clean text-xs font-semibold px-2.5 py-1 border-2 border-black"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications & Achievements */}
        <div className="pixel-panel p-6 sm:p-8">
          <div className="flex items-center justify-between flex-wrap gap-3 mb-6 pb-4 border-b-2 border-white/10">
            <h3 className="font-pixel text-sm sm:text-base text-[#FFD700]">
              CERTIFICATIONS &amp; ACHIEVEMENTS
            </h3>
            <span className="font-mono-clean text-xs text-gray-400">
              {certifications.length} UNLOCKED
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {certifications.map((cert) => (
              <div
                key={`${cert.year}-${cert.title}`}
                className={`p-4 border-2 border-black flex items-start justify-between gap-4 ${
                  cert.highlight
                    ? "bg-[#2a2718] border-[#FFD700]"
                    : "bg-[#141824]"
                }`}
              >
                <div>
                  <h4 className="text-white font-mono-clean text-sm font-bold leading-snug">
                    {cert.title}
                  </h4>
                  <p className="text-gray-400 font-mono-clean text-xs mt-1">
                    {cert.issuer}
                  </p>
                </div>
                <span
                  className={`shrink-0 font-pixel text-[10px] px-2.5 py-1 border-2 border-black ${
                    cert.highlight
                      ? "bg-[#FFD700] text-black"
                      : "bg-[#2a3147] text-white"
                  }`}
                >
                  {cert.year}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
