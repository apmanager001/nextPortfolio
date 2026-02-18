import React from "react";
import Link from "next/link";
import { ExternalLink, Package } from "lucide-react";

const NpmBadge = ({ pkg }) => {
  if (!pkg) return null;
  const url = `https://img.shields.io/npm/dw/${pkg}`;

  return (
    <img
      src={url}
      alt={`Weekly downloads for ${pkg}`}
      className="h-5 w-auto rounded-full bg-base-100/80 border border-base-300"
      loading="lazy"
    />
  );
};

const ProjectCard = ({ project, spotlight = false }) => {
  return (
    <div
      className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 via-white/0 to-[#cfff04]/5 backdrop-blur-xl shadow-[0_18px_60px_rgba(0,0,0,0.75)] transition-transform duration-500 hover:-translate-y-2 hover:shadow-[0_22px_80px_rgba(0,0,0,0.85)] ${
        spotlight ? "md:col-span-2" : ""
      }`}
    >
      <div className="relative aspect-[16/9] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-tr from-[#cfff04]/10 via-transparent to-[#00ff88]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <img
          src={project.image}
          alt={project.title}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
      </div>

      <div className="p-6 sm:p-7 flex flex-col gap-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 mb-1">
              {project.npmPackage && (
                <span className="inline-flex items-center gap-1 rounded-full bg-black/60 px-2 py-0.5 text-[11px] font-semibold text-[#cfff04] border border-[#cfff04]/50">
                  <Package className="w-3.5 h-3.5" />
                  NPM Package
                </span>
              )}
              {project.featured && !project.npmPackage && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#cfff04] px-2 py-0.5 text-[11px] font-semibold text-black shadow-[0_0_20px_rgba(207,255,4,0.8)]">
                  Featured
                </span>
              )}
            </div>
            <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
              {project.title}
            </h3>
          </div>
          <Link
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-sm btn-ghost rounded-full border border-white/10 bg-black/40 hover:border-[#cfff04] hover:bg-black/80"
          >
            <ExternalLink className="w-4 h-4" />
          </Link>
        </div>

        <p className="text-sm leading-relaxed text-base-content/80">
          {project.description}
        </p>

        <div className="flex flex-wrap items-center gap-2 justify-between">
          <div className="flex flex-wrap gap-2">
            {project.stack?.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-white/10 bg-black/60 px-2.5 py-1 text-xs font-medium text-gray-100 shadow-sm"
              >
                {tech}
              </span>
            ))}
          </div>
          {project.npmPackage && <NpmBadge pkg={project.npmPackage} />}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
