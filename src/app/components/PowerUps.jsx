import { useState } from "react";

const powerUps = [
  { label: "UNITY 2D / 3D", color: "#FFD700" },
  { label: "C# & OOP", color: "#FF6347" },
  { label: "DSA & PATTERNS", color: "#4ADE80" },
  { label: "ASEPRITE & GIT", color: "#38BDF8" },
];

export function PowerUps() {
  const [collapsed, setCollapsed] = useState(true);

  return (
    <div className="hidden xl:block fixed bottom-6 right-6 z-40">
      <div className="bg-[#1d2130]/95 border-4 border-black shadow-[6px_6px_0_0_rgba(0,0,0,0.45)] min-w-[205px]">
        <button
          type="button"
          onClick={() => setCollapsed((prev) => !prev)}
          className="w-full flex items-center justify-between gap-3 px-4 py-3 border-b-2 border-black/60 hover:bg-white/5 cursor-pointer"
        >
          <span className="text-[#FFD700] font-pixel text-[10px]">
            CORE STACK
          </span>
          <span className="text-gray-300 font-pixel text-[10px]">
            {collapsed ? "+" : "-"}
          </span>
        </button>

        {!collapsed && (
          <div className="p-4 space-y-2.5">
            {powerUps.map((item) => (
              <div key={item.label} className="flex items-center gap-2.5">
                <span
                  className="w-3.5 h-3.5 border-2 border-black inline-block shrink-0"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-gray-200 font-pixel text-[10px]">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
