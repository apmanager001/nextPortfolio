import React from "react";

const sections = [
  {
    title: "Frontend",
    items: ["Next.js", "Vite", "Tailwind CSS", "DaisyUI", "Lucide-react"],
  },
  {
    title: "Backend",
    items: ["Node.js", "Express"],
  },
  {
    title: "Databases",
    items: ["MongoDB", "PostgreSQL"],
  },
  {
    title: "Authentication",
    items: ["OAuth"],
  },
  {
    title: "Services",
    items: ["Stripe", "Supabase", "Amazon S3", "Cloudflare R2", "Heroku"],
  },
  {
    title: "Libraries",
    items: ["Leaflet", "react-hot-toast"],
  },
];

const SkillsGrid = () => {
  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {sections.map((section) => (
        <div
          key={section.title}
          className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 via-slate-900/60 to-black/80 p-5 shadow-[0_14px_40px_rgba(0,0,0,0.7)]"
        >
          <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-[#cfff04] mb-3">
            {section.title}
          </h3>
          <div className="flex flex-wrap gap-2">
            {section.items.map((item) => (
              <span
                key={item}
                className="rounded-full bg-black/70 px-3 py-1 text-xs font-medium text-gray-100 border border-white/10"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default SkillsGrid;
