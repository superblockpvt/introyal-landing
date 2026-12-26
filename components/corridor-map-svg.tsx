import React from "react";

export function CorridorMapSvg() {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#C9A227]/35 bg-[#0B1F3A] p-6 text-[#FFFFFF] shadow-sm">
      <div className="flex items-center justify-between gap-4 mb-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#C9A227]">
            Trade Corridor
          </p>
          <h3 className="font-heading text-lg font-bold text-[#FFFFFF] mt-0.5">
            Kerala → India → GCC → Global
          </h3>
        </div>
        <span className="text-xs font-medium text-[#F7F3E9]/85">Malappuram HQ</span>
      </div>

      <svg
        viewBox="0 0 720 250"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto"
        role="img"
        aria-label="INTROYAL Kerala to India, GCC, and Global trade corridor map"
      >
        <defs>
          <linearGradient id="corridorArc" x1="110" y1="175" x2="632" y2="108" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#C9A227" />
            <stop offset="65%" stopColor="#F7F3E9" />
            <stop offset="100%" stopColor="#FFFFFF" />
          </linearGradient>
        </defs>

        <rect width="720" height="250" rx="12" fill="#0B1F3A" stroke="#C9A227" strokeOpacity="0.22" />

        {/* Corridor Arcs */}
        <path
          d="M110 165 C 190 95, 255 95, 295 135"
          stroke="url(#corridorArc)"
          strokeWidth="2.2"
          strokeDasharray="5 4"
        />
        <path
          d="M295 135 C 370 72, 445 76, 480 118"
          stroke="url(#corridorArc)"
          strokeWidth="2.5"
        />
        <path
          d="M480 118 C 535 72, 595 75, 632 104"
          stroke="url(#corridorArc)"
          strokeWidth="2.2"
          strokeDasharray="5 4"
        />

        {/* Node 1: Kerala */}
        <circle cx="110" cy="165" r="18" fill="#C9A227" fillOpacity="0.18" />
        <circle cx="110" cy="165" r="7" fill="#C9A227" stroke="#FFFFFF" strokeWidth="2" />
        <text x="110" y="205" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">
          KERALA
        </text>
        <text x="110" y="222" textAnchor="middle" fill="#F7F3E9" fillOpacity="0.8" fontSize="10">
          Malappuram Origin
        </text>

        {/* Node 2: India */}
        <circle cx="295" cy="135" r="18" fill="#C9A227" fillOpacity="0.18" />
        <circle cx="295" cy="135" r="7" fill="#F7F3E9" stroke="#C9A227" strokeWidth="2" />
        <text x="295" y="175" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">
          INDIA
        </text>
        <text x="295" y="192" textAnchor="middle" fill="#F7F3E9" fillOpacity="0.8" fontSize="10">
          Manufacturing Clusters
        </text>

        {/* Node 3: GCC */}
        <circle cx="480" cy="118" r="22" fill="#C9A227" fillOpacity="0.24" />
        <circle cx="480" cy="118" r="8" fill="#C9A227" stroke="#FFFFFF" strokeWidth="2" />
        <text x="480" y="158" textAnchor="middle" fill="#C9A227" fontSize="12" fontWeight="700">
          GCC MARKETS
        </text>
        <text x="480" y="175" textAnchor="middle" fill="#F7F3E9" fillOpacity="0.8" fontSize="10">
          UAE · KSA · Qatar · Oman
        </text>

        {/* Node 4: Global */}
        <circle cx="632" cy="104" r="18" fill="#FFFFFF" fillOpacity="0.14" />
        <circle cx="632" cy="104" r="7" fill="#FFFFFF" stroke="#C9A227" strokeWidth="2" />
        <text x="632" y="144" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">
          GLOBAL
        </text>
        <text x="632" y="161" textAnchor="middle" fill="#F7F3E9" fillOpacity="0.8" fontSize="10">
          Europe · APAC · Africa
        </text>
      </svg>
    </div>
  );
}
