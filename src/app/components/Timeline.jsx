import { Briefcase, GraduationCap } from "lucide-react";

const resume = [
  {
    start: "August 2025",
    end: "Present",
    type: "Career",
    company: "Prepify",
    title: "Frontend Developer, Intern",
    description:
      "Sole frontend developer for Prepify’s AI-powered learning platform, connecting students with personalized study guides. Started the frontend structure and collaborated with backend and design teams to deliver a responsive, user-friendly interface.",
  },
  {
    start: "June 2025",
    end: null,
    type: "Education",
    company: "Codecademy",
    title: "Full Stack Engineer Certificate",
    description: null,
  },
  {
    start: "May 2015",
    end: "May 2022",
    type: "Career",
    company: "Rocket Mortgage",
    title: "Executive Mortgage Banker",
    description:
      "Consistently exceeded sales goals through strong communication and quick client responses. Maintained high client satisfaction and retention due to meticulous attention to detail in all communication. Resolved financing issue by applying problem-solving skills to meet regulatory guidelines.",
  },
  {
    start: "November 2013",
    end: "February 2015",
    type: "Career",
    company: "Discover Financial Services",
    title: "Sr. Account Manager",
    description:
      "Proactively advised clients on various financial products and services, leveraging in-depth knowledge of Discover's offerings. Cultivated strong client relationships through clear and concise communication, resulting in increased product adoption and satisfaction.",
  },
  {
    start: "January 2009",
    end: "December 2010",
    type: "Education",
    company: "Lee University, Cleveland, TN",
    title: "B.S. Business Degree",
    description: null,
  },
  {
    start: "August 2005",
    end: "December 2007",
    type: "Education",
    company: "Henry Ford College, Dearborn, MI",
    title: "Business Administration",
    description: null,
  },
];

const Timeline = () => {
  return (
    <ol className="relative ml-4 border-l border-white/10 space-y-6">
      {resume.map((item) => {
        const Icon = item.type === "Education" ? GraduationCap : Briefcase;
        return (
          <li key={`${item.company}-${item.start}`} className="relative pl-8">
            <span className="absolute -left-4 top-5 flex h-8 w-8 items-center justify-center rounded-full border border-[#cfff04]/50 bg-[#020617] text-[#cfff04] shadow-[0_0_20px_rgba(207,255,4,0.35)]">
              <Icon className="h-4 w-4" />
            </span>
            <div className="rounded-2xl border border-white/10 bg-black/40 p-5 backdrop-blur-md transition-colors hover:border-[#cfff04]/40">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#cfff04]">
                  {item.type}
                </p>
                <p className="text-xs text-base-content/60">
                  {item.start}
                  {item.end ? ` – ${item.end}` : ""}
                </p>
              </div>
              <h3 className="mt-2 text-lg font-semibold tracking-tight">
                {item.title}
              </h3>
              <p className="text-sm text-base-content/70">{item.company}</p>
              {item.description && (
                <p className="mt-3 text-sm leading-relaxed text-base-content/80">
                  {item.description}
                </p>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
};

export default Timeline;
