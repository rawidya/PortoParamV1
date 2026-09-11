"use client";

import React from "react";
import { PERSONAL_INFO } from "@/data/portfolioData";

export const HeroSection: React.FC = () => {
  return (
    <section className="mt-10 md:mt-12">
      <div className="space-y-4">
        {/* Profile Avatar (Circular) */}
        <div className="relative inline-block">
          <img
            src={PERSONAL_INFO.avatar}
            alt={PERSONAL_INFO.name}
            onError={(e) => {
              e.currentTarget.src = "/profile.jpg";
            }}
            className="w-40 h-40 md:w-48 md:h-48 rounded-full object-cover border-2 border-zinc-200 dark:border-zinc-800 shadow-md transition-transform duration-300 hover:scale-105"
          />
        </div>

        {/* Top line with Name and Alias */}
        <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-1 md:gap-4">
          <h1 className="font-serif text-3xl md:text-4xl tracking-tight text-zinc-900 dark:text-zinc-100 font-normal">
            {PERSONAL_INFO.name}
          </h1>
          <p className="italic text-zinc-500 dark:text-zinc-400 text-sm md:text-base font-sans">
            {PERSONAL_INFO.alias}
          </p>
        </div>

        {/* Delicate dashed divider */}
        <hr className="border-dashed border-zinc-200 dark:border-zinc-700" />

        {/* Bio paragraph with warm gold/orange highlighted accents */}
        <p className="text-zinc-700 dark:text-zinc-300 text-base md:text-lg leading-relaxed font-sans">
          {PERSONAL_INFO.bio.intro}{" "}
          <a
            href="#skills"
            className="underline decoration-amber-500/80 decoration-1 underline-offset-4 font-serif italic text-amber-700 dark:text-amber-400 hover:text-amber-800 dark:hover:text-amber-300 transition-colors font-medium"
          >
            {PERSONAL_INFO.bio.highlight1}
          </a>
          {PERSONAL_INFO.bio.middle1}{" "}
          <a
            href="#skills"
            className="underline decoration-amber-500/80 decoration-1 underline-offset-4 font-serif italic text-amber-700 dark:text-amber-400 hover:text-amber-800 dark:hover:text-amber-300 transition-colors font-medium"
          >
            {PERSONAL_INFO.bio.highlight2}
          </a>
          {PERSONAL_INFO.bio.middle2}{" "}
          <a
            href="#skills"
            className="underline decoration-amber-500/80 decoration-1 underline-offset-4 font-serif italic text-amber-700 dark:text-amber-400 hover:text-amber-800 dark:hover:text-amber-300 transition-colors font-medium"
          >
            {PERSONAL_INFO.bio.highlight3}
          </a>{" "}
          {PERSONAL_INFO.bio.outro}
        </p>
      </div>
    </section>
  );
};
