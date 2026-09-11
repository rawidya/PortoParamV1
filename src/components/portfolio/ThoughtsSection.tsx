"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Terminal, BookOpen } from "lucide-react";
import { ArticleReaderModal } from "./ArticleReaderModal";

export const ThoughtsSection: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section className="mt-20 md:mt-24">
      {/* Centered Dashed Card */}
      <div className="w-full border border-dashed border-zinc-300/90 dark:border-zinc-700/80 rounded-2xl p-8 sm:p-12 text-center bg-zinc-50/40 dark:bg-zinc-900/40 hover:bg-zinc-50/80 dark:hover:bg-zinc-900/70 transition-colors duration-200">
        <div className="max-w-md mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 text-xs font-mono border border-amber-200/60 dark:border-amber-800/50">
            <Terminal className="w-3.5 h-3.5" />
            <span>CTF & Security Field Notes</span>
          </div>

          <h2 className="font-serif text-3xl md:text-4xl text-zinc-900 dark:text-zinc-100 font-bold tracking-tight">
            Discover my Thoughts & Writeups
          </h2>

          <p className="text-zinc-500 dark:text-zinc-400 text-sm md:text-base font-sans leading-relaxed">
            CTF challenge writeups, offensive security research, and engineering notes.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/writeups"
              className="inline-flex items-center justify-center gap-2 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-zinc-200 active:scale-95 px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 shadow-sm cursor-pointer"
            >
              <span>Explore Writeups</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </Link>

            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center justify-center gap-2 bg-white dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-700/70 active:scale-95 px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 shadow-sm cursor-pointer"
            >
              <BookOpen className="w-4 h-4 text-zinc-500 dark:text-zinc-400" />
              <span>Read Articles</span>
            </button>
          </div>
        </div>
      </div>

      {/* Reader Modal */}
      <ArticleReaderModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </section>
  );
};
