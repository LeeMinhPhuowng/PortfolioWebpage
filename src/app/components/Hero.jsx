import { profile } from "../../data/portfolioData";

export function Hero() {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center relative pt-24 pb-20 px-4 sm:px-6"
    >
      <div className="max-w-4xl mx-auto text-center z-10">
        {/* Status badge */}
        <div className="inline-flex items-center gap-3 bg-[#1d2130]/90 border-4 border-black px-4 py-2 mb-8 shadow-[6px_6px_0_0_rgba(0,0,0,0.4)]">
          <span className="w-2.5 h-2.5 bg-[#4ADE80] inline-block animate-pulse" />
          <span className="font-pixel text-[10px] sm:text-xs text-[#FFD700] tracking-wider">
            {profile.handle.toUpperCase()} // UNITY 2D &amp; 3D
          </span>
        </div>

        {/* Main Title */}
        <h1 className="text-white font-pixel text-3xl sm:text-5xl md:text-6xl mb-6 leading-tight drop-shadow-[5px_5px_0_rgba(0,0,0,0.6)] tracking-wider">
          LE MINH
          <br />
          PHUONG
        </h1>

        {/* Role & Education */}
        <div className="space-y-4 mb-10">
          <p className="text-[#FFD700] font-pixel text-sm sm:text-base drop-shadow-[3px_3px_0_rgba(0,0,0,0.75)]">
            {profile.role} &bull; {profile.subtitle}
          </p>
          <p className="inline-block bg-[#141827]/75 border-2 border-black px-4 py-2 text-white font-mono-clean text-xs sm:text-sm font-medium shadow-[4px_4px_0_0_rgba(0,0,0,0.35)] max-w-2xl mx-auto">
            {profile.university}
          </p>
        </div>

        {/* Quick Highlights Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-xl mx-auto mb-10">
          {[
            { label: "GAMES ON ITCH", value: "4+" },
            { label: "SEEExIEC 2026", value: "FINALIST" },
            { label: "TOEIC", value: "870/990" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-[#1d2130]/90 border-4 border-black px-3 py-3 shadow-[5px_5px_0_0_rgba(0,0,0,0.4)]"
            >
              <div className="font-pixel text-xs sm:text-sm text-[#FFD700] mb-1">
                {stat.value}
              </div>
              <div className="font-mono-clean text-[11px] text-gray-300 font-semibold">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => scrollToSection("projects")}
            className="bg-[#FFD700] text-black font-pixel text-xs sm:text-sm px-7 py-4 pixel-btn cursor-pointer"
          >
            PLAY MY GAMES
          </button>

          <a
            href="https://tooslothfultocode.itch.io/"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#FA5C5C] text-white font-pixel text-xs sm:text-sm px-7 py-4 pixel-btn inline-block"
          >
            ITCH.IO PAGE
          </a>

          <a
            href={profile.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white text-black font-pixel text-xs sm:text-sm px-7 py-4 pixel-btn inline-block"
          >
            VIEW CV
          </a>
        </div>
      </div>
    </section>
  );
}
