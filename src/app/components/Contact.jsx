import { useState } from "react";
import { profile } from "../../data/portfolioData";

export function Contact() {
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = profile.emailHref;
    }
  };

  const handleSendMail = (e) => {
    e.preventDefault();
    const finalSubject = encodeURIComponent(
      subject.trim() || "Game Development Inquiry - Portfolio"
    );
    const finalBody = encodeURIComponent(message.trim());
    window.location.href = `mailto:${profile.email}?subject=${finalSubject}&body=${finalBody}`;
  };

  return (
    <section id="contact" className="min-h-screen py-24 px-4 sm:px-6 relative z-10">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-14">
          <p className="font-pixel text-xs text-[#FFD700] mb-3 drop-shadow-[2px_2px_0_rgba(0,0,0,0.6)]">
            FINAL STAGE // START CO-OP
          </p>
          <h2 className="text-white font-pixel text-2xl sm:text-4xl drop-shadow-[4px_4px_0_rgba(0,0,0,0.6)]">
            CONTACT
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          {/* Direct Info Card */}
          <div className="lg:col-span-5 pixel-panel p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <h3 className="font-pixel text-sm text-[#FFD700] mb-4">
                DIRECT CHANNELS
              </h3>
              <p className="text-gray-300 font-mono-clean text-sm leading-relaxed mb-6">
                Open to game development internships, junior roles, game jams,
                and collaborative Unity projects.
              </p>

              <div className="space-y-4">
                <div className="bg-[#141824] border-2 border-black p-4">
                  <div className="font-pixel text-[10px] text-gray-400 mb-1.5">
                    EMAIL
                  </div>
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <a
                      href={profile.emailHref}
                      className="text-white font-mono-clean text-sm font-semibold hover:text-[#FFD700] break-all"
                    >
                      {profile.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="font-pixel text-[9px] px-2.5 py-1.5 bg-[#FFD700] text-black border-2 border-black cursor-pointer"
                    >
                      {copied ? "COPIED" : "COPY"}
                    </button>
                  </div>
                </div>

                <div className="bg-[#141824] border-2 border-black p-4">
                  <div className="font-pixel text-[10px] text-gray-400 mb-1.5">
                    PHONE
                  </div>
                  <a
                    href={profile.phoneHref}
                    className="text-white font-mono-clean text-sm font-semibold hover:text-[#FFD700]"
                  >
                    {profile.phone}
                  </a>
                </div>

                <div className="bg-[#141824] border-2 border-black p-4">
                  <div className="font-pixel text-[10px] text-gray-400 mb-1.5">
                    LOCATION
                  </div>
                  <div className="text-white font-mono-clean text-sm font-semibold">
                    {profile.location}
                  </div>
                </div>
              </div>
            </div>

            <a
              href={profile.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 text-center bg-[#4ADE80] text-black font-pixel text-xs px-5 py-3.5 pixel-btn block"
            >
              DOWNLOAD / VIEW CV (PDF)
            </a>
          </div>

          {/* Quick Mail Composer */}
          <div className="lg:col-span-7 pixel-panel p-6 sm:p-8">
            <h3 className="font-pixel text-sm text-[#FFD700] mb-2">
              SEND A MESSAGE
            </h3>
            <p className="text-gray-300 font-mono-clean text-xs sm:text-sm mb-6">
              Compose your message below to open a pre-filled email directly to{" "}
              <span className="text-white font-semibold">{profile.email}</span>.
            </p>

            <form onSubmit={handleSendMail} className="space-y-5">
              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-white font-pixel text-[10px] mb-2.5"
                >
                  SUBJECT
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full bg-[#141824] text-white border-4 border-black px-4 py-3 font-mono-clean text-sm focus:outline-none focus:border-[#FFD700]"
                  placeholder="Game Developer Opportunity / Collaboration"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-white font-pixel text-[10px] mb-2.5"
                >
                  MESSAGE
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-[#141824] text-white border-4 border-black px-4 py-3 font-mono-clean text-sm focus:outline-none focus:border-[#FFD700] resize-none"
                  placeholder="Hi Phuong, I checked out your games on itch.io and would love to connect..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#FFD700] text-black font-pixel text-xs sm:text-sm px-8 py-4 pixel-btn cursor-pointer"
              >
                OPEN IN MAIL CLIENT
              </button>
            </form>
          </div>
        </div>

        {/* Social Links */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-16">
          {profile.socials.map((item) => (
            <a
              key={item.name}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="pixel-panel pixel-panel-hover p-4 text-center block group"
            >
              <div
                className="w-full h-1.5 mb-3 border border-black"
                style={{ backgroundColor: item.accent }}
              />
              <div className="font-pixel text-xs text-white group-hover:text-[#FFD700] transition-colors">
                {item.name}
              </div>
              <div className="font-mono-clean text-[11px] text-gray-400 mt-1 truncate">
                {item.label}
              </div>
            </a>
          ))}
        </div>

        {/* Footer */}
        <footer className="text-center pt-8 border-t-2 border-white/10">
          <p className="text-gray-300 font-pixel text-[11px]">
            &copy; 2026 {profile.displayName} ({profile.handle.toUpperCase()})
          </p>
          <p className="text-gray-400 font-mono-clean text-xs mt-2">
            Built with React, Tailwind CSS &amp; 16-bit Pixel Sky Canvas
          </p>
        </footer>
      </div>
    </section>
  );
}
