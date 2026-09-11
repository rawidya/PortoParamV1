import React from "react";
import { SKILL_CATEGORIES } from "@/data/portfolioData";
import { SkillIcon } from "@/components/common/SkillIcon";
import { ArrowUpRight } from "lucide-react";

export const SkillSets: React.FC = () => {
  return (
    <section id="skills" className="mt-16 md:mt-20">
      <h2 className="font-serif text-2xl md:text-3xl text-zinc-900 dark:text-zinc-100 tracking-tight font-normal">
        Skill Sets
      </h2>

      <div className="mt-8 space-y-10">
        {SKILL_CATEGORIES.map((category) => (
          <div key={category.title} className="space-y-4">
            <h3 className="text-sm font-medium text-zinc-500 dark:text-zinc-400 tracking-wide">
              {category.title}
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-x-4 gap-y-3.5">
              {category.skills.map((skill) => (
                <a
                  key={skill.name}
                  href={skill.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between p-2 -m-2 rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors duration-150"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="shrink-0 flex items-center justify-center w-5 h-5 text-zinc-600 dark:text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-zinc-100 transition-colors">
                      <SkillIcon name={skill.name} slug={skill.iconSlug} className="w-4 h-4" />
                    </span>
                    <span className="text-sm text-zinc-700 dark:text-zinc-300 group-hover:text-zinc-950 dark:group-hover:text-zinc-50 font-normal truncate">
                      {skill.name}
                    </span>
                  </div>

                  <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400 dark:text-zinc-500 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 shrink-0 ml-1" />
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
