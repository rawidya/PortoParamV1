import React from "react";
import { EDUCATION } from "@/data/portfolioData";
import { GraduationCap, BookOpen } from "lucide-react";

export const EducationSection: React.FC = () => {
  return (
    <section id="education" className="mt-20 md:mt-24">
      <div className="space-y-1">
        <h2 className="font-serif text-2xl md:text-3xl text-zinc-900 dark:text-zinc-100 tracking-tight font-normal">
          Education
        </h2>
        <p className="text-sm text-zinc-400 dark:text-zinc-500">
          Academic background & learning journey.
        </p>
      </div>

      <div className="mt-10 space-y-8">
        {EDUCATION.map((edu) => (
          <div key={edu.id} className="flex gap-5 group">
            {/* Left icon */}
            <div className="flex flex-col items-center">
              <div className="w-8 h-8 rounded-full bg-amber-600 text-white flex items-center justify-center shrink-0 shadow-sm transition-transform duration-200 group-hover:scale-110">
                <GraduationCap className="w-4 h-4" />
              </div>
            </div>

            {/* Right content */}
            <div className="space-y-2.5 pb-2 flex-1">
              <div>
                <div className="flex flex-wrap items-baseline gap-2">
                  {edu.isCurrent && (
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-soft-pulse shrink-0 inline-block self-center" />
                  )}
                  <h3 className="font-serif text-lg md:text-xl font-medium text-zinc-900 dark:text-zinc-100">
                    {edu.school}
                  </h3>
                </div>

                <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-0.5">
                  <a
                    href={edu.schoolUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-zinc-900 dark:text-zinc-200 font-medium hover:underline inline-block"
                  >
                    {edu.degree}
                  </a>{" "}
                  <span className="text-zinc-300 dark:text-zinc-600">·</span>{" "}
                  <span className="text-zinc-500 font-mono text-xs">
                    Grade: {edu.grade}
                  </span>{" "}
                  <span className="text-zinc-300 dark:text-zinc-600">·</span>{" "}
                  <span className="text-zinc-500 font-mono text-xs">
                    {edu.period}
                  </span>
                </p>
              </div>

              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed whitespace-pre-line font-sans">
                {edu.description}
              </p>

              {/* Skills badges */}
              {edu.skills.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {edu.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 border border-zinc-200/60 dark:border-zinc-700"
                    >
                      ◇ {skill}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
