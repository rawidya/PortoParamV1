"use client";

import React, { useState } from "react";
import Link from "next/link";
import { WRITEUPS } from "@/data/portfolioData";
import { ArrowLeft, Download, ExternalLink, Flag, Terminal } from "lucide-react";

export default function WriteupsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = ["All", "Full CTF Writeup", "Web Exploitation", "Reverse Engineering", "Forensics", "Cryptography"];

  const filteredWriteups = selectedCategory === "All"
    ? WRITEUPS
    : WRITEUPS.filter((w) => w.category === selectedCategory || w.tags.includes(selectedCategory));

  return (
    <main className="max-w-3xl mx-auto px-6 md:px-0 py-12 md:py-16">
      {/* Top back navigation */}
      <div className="mb-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-400 dark:text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors group"
        >
          <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
          <span>Back to Portfolio</span>
        </Link>
      </div>

      {/* Page Title & Intro */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <Terminal className="w-6 h-6 text-amber-600 dark:text-amber-400" />
          <h1 className="font-serif text-3xl md:text-4xl text-zinc-900 dark:text-zinc-100 tracking-tight font-normal">
            CTF & Security Writeups
          </h1>
        </div>
        <p className="text-zinc-600 dark:text-zinc-400 text-sm md:text-base leading-relaxed font-sans">
          Technical post-mortems, exploit scripts, and methodology notes from national Capture The Flag (CTF) competitions and vulnerability research.
        </p>
      </div>

      <hr className="border-dashed border-zinc-200 dark:border-zinc-800 my-8" />

      {/* Category Pills */}
      <div className="flex flex-wrap items-center gap-2 mb-8">
        {categories.map((cat) => {
          const isActive = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                isActive
                  ? "bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 shadow-sm"
                  : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700 hover:text-zinc-900 dark:hover:text-zinc-100"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Writeups List */}
      <div className="space-y-8">
        {filteredWriteups.map((item) => (
          <article
            key={item.id}
            className="p-6 md:p-8 rounded-2xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:border-zinc-400/80 dark:hover:border-zinc-700 shadow-sm transition-all duration-200 space-y-6"
          >
            {/* Header info */}
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-zinc-400 dark:text-zinc-500">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 font-medium">
                    {item.competition}
                  </span>
                  <span>·</span>
                  <span className="text-amber-700 dark:text-amber-400 font-medium">Team: {item.team}</span>
                </div>
                <span>{item.year}</span>
              </div>

              <h2 className="font-serif text-xl md:text-2xl font-medium text-zinc-900 dark:text-zinc-100">
                {item.title}
              </h2>

              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-sans">
                {item.summary}
              </p>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-zinc-50 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 border border-zinc-200/60 dark:border-zinc-700/60"
                >
                  #{tag}
                </span>
              ))}
            </div>

            {/* Solved Challenges Section */}
            <div className="space-y-3 pt-2">
              <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-400 dark:text-zinc-500 flex items-center gap-1.5">
                <Flag className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>Featured Solved Challenges:</span>
              </h3>

              <div className="grid grid-cols-1 gap-2.5">
                {item.challengesSolved.map((ch, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-lg bg-zinc-50/80 dark:bg-zinc-800/60 border border-zinc-200/60 dark:border-zinc-700/60 text-xs space-y-1.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-zinc-800 dark:text-zinc-200 font-mono">
                        {ch.name}
                      </span>
                      <span className="text-[11px] font-mono text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/40 px-1.5 py-0.2 rounded border border-emerald-200/50 dark:border-emerald-800/40">
                        +{ch.points} pts
                      </span>
                    </div>
                    <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                      {ch.description}
                    </p>
                    {ch.flagSample && (
                      <div className="pt-1 flex items-center gap-1.5 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                        <span className="text-zinc-400 dark:text-zinc-500">Flag:</span>
                        <code className="px-1.5 py-0.5 rounded bg-zinc-200/60 dark:bg-zinc-700/60 text-zinc-800 dark:text-zinc-200 text-[10px]">
                          {ch.flagSample}
                        </code>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Document Download / View button */}
            {item.fileUrl && (
              <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-100 dark:border-zinc-800">
                <span className="text-xs font-mono text-zinc-400 dark:text-zinc-500 truncate max-w-xs">
                  Source file: {item.fileName}
                </span>
                <a
                  href={encodeURI(item.fileUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  download={item.fileUrl.toLowerCase().endsWith(".pdf") ? undefined : ""}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-zinc-900 dark:bg-zinc-100 hover:bg-zinc-800 dark:hover:bg-zinc-200 text-white dark:text-zinc-900 text-xs font-medium transition-colors shadow-sm"
                >
                  {item.fileUrl.toLowerCase().endsWith(".pdf") ? (
                    <ExternalLink className="w-3.5 h-3.5" />
                  ) : (
                    <Download className="w-3.5 h-3.5" />
                  )}
                  <span>
                    {item.fileUrl.toLowerCase().endsWith(".pdf")
                      ? "View Official Writeup"
                      : "Download Official Writeup"}
                  </span>
                </a>
              </div>
            )}
          </article>
        ))}
      </div>

      {/* Footer link */}
      <div className="mt-16 text-center text-xs text-zinc-400 dark:text-zinc-500 font-mono">
        <p>Document archive maintained by Parama Widyadhana Putra Arif</p>
      </div>
    </main>
  );
}
