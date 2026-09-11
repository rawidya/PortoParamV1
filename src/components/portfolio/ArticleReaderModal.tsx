"use client";

import React, { useState } from "react";
import { ARTICLES } from "@/data/portfolioData";
import { ArticleItem } from "@/lib/types";
import { X, ArrowLeft, Clock, Calendar } from "lucide-react";

interface ArticleReaderModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ArticleReaderModal: React.FC<ArticleReaderModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [selectedArticle, setSelectedArticle] = useState<ArticleItem | null>(null);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-zinc-950/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-2xl max-h-[90vh] bg-white dark:bg-zinc-900 rounded-2xl shadow-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-100 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/50">
          <div className="flex items-center gap-2">
            {selectedArticle && (
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                className="p-1 rounded-md text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-200/60 dark:hover:bg-zinc-800 transition-colors"
                title="Back to list"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <span className="font-serif italic text-sm text-zinc-600 dark:text-zinc-400">
              {selectedArticle ? "Reading Note" : "Discover My Thoughts"}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            title="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 md:p-8 overflow-y-auto space-y-6">
          {!selectedArticle ? (
            /* Articles List View */
            <div className="space-y-6">
              <div className="space-y-1">
                <h3 className="font-serif text-2xl text-zinc-900 dark:text-zinc-100">
                  Engineering & Security Notes
                </h3>
                <p className="text-sm text-zinc-500 dark:text-zinc-400">
                  Select an essay or case study to read the full breakdown.
                </p>
              </div>

              <div className="space-y-4">
                {ARTICLES.map((art) => (
                  <article
                    key={art.id}
                    onClick={() => setSelectedArticle(art)}
                    className="p-5 rounded-xl border border-zinc-200/80 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-600 bg-white dark:bg-zinc-900/60 hover:bg-zinc-50/50 dark:hover:bg-zinc-800/40 transition-all duration-200 cursor-pointer group"
                  >
                    <div className="flex items-center gap-3 text-xs text-zinc-400 dark:text-zinc-500 font-mono mb-2">
                      <span>{art.date}</span>
                      <span>·</span>
                      <span>{art.readTime}</span>
                    </div>

                    <h4 className="font-serif text-lg font-medium text-zinc-900 dark:text-zinc-100 group-hover:text-amber-700 dark:group-hover:text-amber-400 transition-colors">
                      {art.title}
                    </h4>

                    <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-2 line-clamp-2 leading-relaxed">
                      {art.summary}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mt-3.5">
                      {art.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[11px] px-2 py-0.5 rounded-md bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 font-mono"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ) : (
            /* Single Article Full View */
            <div className="space-y-6">
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-xs text-zinc-400 dark:text-zinc-500 font-mono">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {selectedArticle.date}
                  </span>
                  <span>·</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {selectedArticle.readTime}
                  </span>
                </div>

                <h3 className="font-serif text-2xl md:text-3xl text-zinc-900 dark:text-zinc-100 leading-tight font-normal">
                  {selectedArticle.title}
                </h3>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {selectedArticle.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2.5 py-0.5 rounded-md bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border border-amber-200/50 dark:border-amber-800/50 font-mono"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <hr className="border-dashed border-zinc-200 dark:border-zinc-800" />

              <div className="space-y-4 text-zinc-700 dark:text-zinc-300 leading-relaxed text-sm md:text-base font-sans">
                {selectedArticle.content.map((paragraph, pIdx) => (
                  <p key={pIdx}>{paragraph}</p>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
