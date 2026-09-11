import React from "react";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { Github, Linkedin, Instagram, Twitter } from "lucide-react";

export const SocialSidebarLeft: React.FC = () => {
  const socials = [
    {
      name: "LinkedIn",
      url: PERSONAL_INFO.socials.linkedin,
      icon: <Linkedin className="w-4 h-4" />,
    },
    {
      name: "GitHub",
      url: PERSONAL_INFO.socials.github,
      icon: <Github className="w-4 h-4" />,
    },
    {
      name: "Instagram",
      url: PERSONAL_INFO.socials.instagram,
      icon: <Instagram className="w-4 h-4" />,
    },
    {
      name: "Twitter / X",
      url: PERSONAL_INFO.socials.twitter,
      icon: <Twitter className="w-4 h-4" />,
    },
  ];

  return (
    <aside
      aria-label="Social links sidebar"
      className="fixed h-screen left-0 px-8 lg:px-10 justify-center items-center hidden md:flex z-30 pointer-events-none"
    >
      <div className="space-y-8 pointer-events-auto">
        {socials.map((item) => (
          <a
            key={item.name}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            title={item.name}
            aria-label={item.name}
            className="text-zinc-400 dark:text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors duration-200 block p-1.5 -m-1.5 hover:scale-110 active:scale-95 transition-transform"
          >
            {item.icon}
          </a>
        ))}
      </div>
    </aside>
  );
};
