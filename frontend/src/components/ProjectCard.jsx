// src/components/ProjectCard.jsx
import React from "react";

export default function ProjectCard({ p }) {
  return (
    <div className="bg-[#1E1E2F] hover:bg-[#2A2950] transition-all duration-300 p-5 rounded-2xl shadow-lg border border-[#4F46E5] hover:shadow-[#4F46E5]/30">
      <h3 className="text-white font-semibold text-lg mb-2">
        {p.title || "Untitled Project"}
      </h3>
      <p className="text-gray-300 mb-3">{p.description || "No description provided."}</p>
      {p.tech?.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-2">
          {p.tech.map((t, i) => (
            <span
              key={i}
              className="text-xs bg-[#4F46E5]/20 text-indigo-300 px-2 py-1 rounded-full"
            >
              {t}
            </span>
          ))}
        </div>
      )}
      {p.link && (
        <a
          href={p.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-4 text-indigo-400 hover:text-indigo-300 text-sm font-medium"
        >
          View Project →
        </a>
      )}
    </div>
  );
}
