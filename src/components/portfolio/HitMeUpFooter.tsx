import React from "react";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { Github, Linkedin, Instagram, Twitter, Mail } from "lucide-react";

export const HitMeUpFooter: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      name: "LinkedIn",
      url: PERSONAL_INFO.socials.linkedin,
      icon: <Linkedin className="w-4 h-4" />,
    },
    {
      name: "Github",
      url: PERSONAL_INFO.socials.github,
      icon: <Github className="w-4 h-4" />,
    },
    {
      name: "Instagram",
      url: PERSONAL_INFO.socials.instagram,
      icon: <Instagram className="w-4 h-4" />,
    },
  ];

  return (
    <footer className="mt-20 md:mt-28">
      <hr className="border-dashed border-zinc-200 dark:border-zinc-800" />

      <div className="py-16 md:py-20 space-y-8">
        {/* Hit Me Up section */}
        <div className="space-y-1">
          <h2 className="font-serif text-2xl md:text-3xl text-zinc-900 dark:text-zinc-100 tracking-tight font-normal">
            Hit Me Up
          </h2>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="text-sm text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors inline-flex items-center gap-1.5 font-mono"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>{PERSONAL_INFO.email}</span>
          </a>
        </div>

        {/* Social Icons row */}
        <div className="flex flex-wrap items-center gap-6 pt-2">
          {socialLinks.map((item) => (
            <a
              key={item.name}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors inline-flex items-center gap-2 group"
            >
              <span className="text-zinc-400 dark:text-zinc-500 group-hover:text-zinc-900 dark:group-hover:text-zinc-100 transition-colors">
                {item.icon}
              </span>
              <span>{item.name}</span>
            </a>
          ))}
        </div>

        {/* Bottom Credit */}
        <div className="pt-6 border-t border-zinc-100 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-zinc-400 dark:text-zinc-500">
          <p>
            {currentYear} • Designed & Built with love by Param
          </p>
        </div>
      </div>
    </footer>
  );
};
