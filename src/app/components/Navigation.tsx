import { useEffect, useState } from "react";
import { profile } from "../../data/portfolioData";

const navItems = [
  { name: "HOME", id: "hero" },
  { name: "PROJECTS", id: "projects" },
  { name: "ABOUT", id: "about" },
  { name: "CONTACT", id: "contact" },
];

export function Navigation() {
  const [activeSection, setActiveSection] = useState("hero");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 180;
      for (let i = navItems.length - 1; i >= 0; i--) {
        const el = document.getElementById(navItems[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(navItems[i].id);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#181c29]/95 backdrop-blur-xs border-b-4 border-black shadow-[0_6px_0_0_rgba(0,0,0,0.4)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5">
        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => scrollToSection("hero")}
            className="flex items-center gap-3 text-left group"
          >
            <span className="w-3.5 h-3.5 bg-[#FFD700] border-2 border-black inline-block group-hover:scale-110 transition-transform" />
            <span className="text-white font-pixel text-xs sm:text-sm tracking-wider">
              {profile.displayName}
            </span>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-2 lg:gap-4">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`font-pixel text-[11px] px-3.5 py-2 border-2 transition-all duration-150 ${
                    isActive
                      ? "bg-[#FFD700] text-black border-black shadow-[3px_3px_0_0_rgba(0,0,0,0.5)]"
                      : "text-white border-transparent hover:bg-[#FFD700] hover:text-black hover:border-black"
                  }`}
                >
                  {item.name}
                </button>
              );
            })}
            <a
              href={profile.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-pixel text-[11px] px-3.5 py-2 bg-[#4ADE80] text-black border-2 border-black shadow-[3px_3px_0_0_rgba(0,0,0,0.45)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all"
            >
              CV PDF
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="md:hidden font-pixel text-xs px-3 py-2 bg-[#FFD700] text-black border-2 border-black"
          >
            {menuOpen ? "CLOSE" : "MENU"}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {menuOpen && (
          <div className="md:hidden mt-4 pt-4 border-t-2 border-white/15 flex flex-col gap-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={`text-left font-pixel text-xs px-4 py-3 border-2 ${
                  activeSection === item.id
                    ? "bg-[#FFD700] text-black border-black"
                    : "text-white border-white/15 hover:bg-white/10"
                }`}
              >
                {item.name}
              </button>
            ))}
            <a
              href={profile.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-left font-pixel text-xs px-4 py-3 bg-[#4ADE80] text-black border-2 border-black"
            >
              VIEW CV (PDF)
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}
