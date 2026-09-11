import React from "react";
import { PERSONAL_INFO } from "@/data/portfolioData";

export const EmailSidebarRight: React.FC = () => {
  return (
    <aside
      aria-label="Email contact sidebar"
      className="fixed h-screen right-0 px-8 lg:px-12 justify-center items-center hidden md:flex z-30 pointer-events-none"
    >
      <div className="rotate-90 origin-center pointer-events-auto">
        <a
          href={`mailto:${PERSONAL_INFO.email}`}
          className="text-xs font-mono tracking-wider text-zinc-400 dark:text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors duration-200 block py-1"
        >
          {PERSONAL_INFO.email}
        </a>
      </div>
    </aside>
  );
};
