import React from "react";
import { EXPERIENCES } from "@/data/portfolioData";
import { Shield, Code, Server, Glasses } from "lucide-react";

export const ExperienceTimeline: React.FC = () => {
  const getExperienceIcon = (type: string) => {
    switch (type) {
      case "security":
        return <Glasses className="w-4 h-4" />;
      case "cloud":
        return <Server className="w-4 h-4" />;
      default:
        return <Code className="w-4 h-4" />;
    }
  };

  return (
    <section id="experiences" className="mt-20 md:mt-24">
      <div className="space-y-1">
        <h2 className="font-serif text-2xl md:text-3xl text-zinc-900 dark:text-zinc-100 tracking-tight font-normal">
          Experiences
        </h2>
        <p className="text-sm text-zinc-400 dark:text-zinc-500">
          My professional experiences journey.
        </p>
      </div>

      <div className="mt-10 space-y-10">
        {EXPERIENCES.map((exp, idx) => {
          const isLast = idx === EXPERIENCES.length - 1;

          return (
            <div key={exp.id} className="flex gap-5 group">
              {/* Timeline left track with circular icon */}
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 rounded-full bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 flex items-center justify-center shrink-0 shadow-sm transition-transform duration-200 group-hover:scale-110">
                  {getExperienceIcon(exp.iconType)}
                </div>
                {!isLast && (
                  <div className="w-px bg-zinc-200 dark:bg-zinc-700 flex-1 my-2 min-h-[50px]" />
                )}
              </div>

              {/* Timeline right content */}
              <div className="space-y-2.5 pb-2 flex-1">
                <div>
                  <div className="flex flex-wrap items-baseline gap-2">
                    {exp.isCurrent && (
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-soft-pulse shrink-0 inline-block self-center" />
                    )}
                    <h3 className="font-serif text-lg md:text-xl font-medium text-zinc-900 dark:text-zinc-100">
                      {exp.title}
                    </h3>
                    <sup className="text-zinc-400 dark:text-zinc-500 text-xs font-sans tracking-wide">
                      {exp.roleType}
                    </sup>
                  </div>

                  <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-0.5">
                    <a
                      href={exp.companyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-zinc-900 dark:text-zinc-200 font-medium hover:underline inline-block"
                    >
                      {exp.company}
                    </a>{" "}
                    <span className="text-zinc-300 dark:text-zinc-600">·</span>{" "}
                    <span className="text-zinc-500 font-mono text-xs">
                      {exp.period}
                    </span>
                  </p>
                </div>

                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed whitespace-pre-line font-sans">
                  {exp.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
