"use client";

import React, { useState } from "react";
import { ACHIEVEMENTS } from "@/data/portfolioData";
import { AchievementItem } from "@/data/portfolioData";
import { Award, ExternalLink, FileText, X, CheckCircle2, ShieldCheck } from "lucide-react";

export const AchievementsSection: React.FC = () => {
  const [selectedAchievement, setSelectedAchievement] = useState<AchievementItem | null>(null);

  return (
    <section id="achievements" className="mt-20 md:mt-24">
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <h2 className="font-serif text-2xl md:text-3xl text-zinc-900 dark:text-zinc-100 tracking-tight font-normal">
            Achievements & Certifications
          </h2>
        </div>
        <p className="text-sm text-zinc-400 dark:text-zinc-500">
          CTF finalist honors, cybersecurity badges, and professional credentials.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {ACHIEVEMENTS.map((item) => (
          <div
            key={item.id}
            onClick={() => setSelectedAchievement(item)}
            className="group relative p-5 rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 hover:border-zinc-400 dark:hover:border-zinc-600 hover:shadow-sm transition-all duration-200 cursor-pointer flex flex-col justify-between"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 font-medium">
                  {item.category}
                </span>
                <span className="text-[11px] font-mono text-zinc-400 dark:text-zinc-500">
                  {item.date}
                </span>
              </div>

              <div>
                <h3 className="font-serif text-base md:text-lg font-medium text-zinc-900 dark:text-zinc-100 group-hover:text-amber-700 dark:group-hover:text-amber-400 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 font-sans mt-0.5">
                  {item.issuer}
                </p>
              </div>

              <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed line-clamp-2">
                {item.description}
              </p>
            </div>

            {/* Bottom action indicator */}
            <div className="pt-3 mt-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-xs text-zinc-400 dark:text-zinc-500 group-hover:text-zinc-800 dark:group-hover:text-zinc-200 transition-colors">
              <span className="inline-flex items-center gap-1">
                {item.imagePreview ? (
                  <>
                    <Award className="w-3.5 h-3.5 text-amber-600" />
                    <span>View certificate</span>
                  </>
                ) : (
                  <>
                    <FileText className="w-3.5 h-3.5 text-blue-600" />
                    <span>View credential</span>
                  </>
                )}
              </span>
              <ExternalLink className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </div>
        ))}
      </div>

      {/* Certificate Preview Modal */}
      {selectedAchievement && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-zinc-900/50 dark:bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setSelectedAchievement(null)}
        >
          <div
            className="relative w-full max-w-4xl max-h-[90vh] bg-white dark:bg-zinc-900 rounded-2xl shadow-2xl border border-zinc-200 dark:border-zinc-700 overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-100 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/80">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-amber-600" />
                <span className="font-serif italic text-sm text-zinc-700 dark:text-zinc-300">
                  {selectedAchievement.issuer}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedAchievement(null)}
                className="p-1 rounded-full text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-200/50 dark:hover:bg-zinc-700 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 overflow-y-auto space-y-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-mono px-2 py-0.5 rounded bg-amber-50 dark:bg-amber-900/30 text-amber-800 dark:text-amber-300 border border-amber-200/60 dark:border-amber-700/40">
                    {selectedAchievement.badgeText}
                  </span>
                  <span className="text-xs text-zinc-400 dark:text-zinc-500 font-mono">
                    {selectedAchievement.date}
                  </span>
                </div>
                <h3 className="font-serif text-2xl text-zinc-900 dark:text-zinc-100 font-medium">
                  {selectedAchievement.title}
                </h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-2">
                  {selectedAchievement.description}
                </p>
              </div>

              {/* Certificate Image or Document link */}
              {selectedAchievement.imagePreview ? (
                <div className="mt-4 rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-700 shadow-sm bg-zinc-100 dark:bg-zinc-800">
                  <img
                    src={selectedAchievement.imagePreview}
                    alt={selectedAchievement.title}
                    className="w-full h-auto object-contain max-h-[500px]"
                  />
                </div>
              ) : selectedAchievement.pdfUrl ? (
                <div className="mt-4 space-y-3">
                  <div className="rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-700 shadow-sm bg-zinc-100 dark:bg-zinc-800">
                    <iframe
                      src={`${encodeURI(selectedAchievement.pdfUrl)}#view=FitH&toolbar=1&navpanes=0`}
                      title={selectedAchievement.title}
                      className="w-full h-[65vh] min-h-[400px] border-0"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-3 text-xs text-zinc-500 dark:text-zinc-400">
                    <span>Document is stored in PDF format. Scroll inside the viewer to read.</span>
                    <a
                      href={encodeURI(selectedAchievement.pdfUrl)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 font-medium transition-colors shrink-0"
                    >
                      <span>Open in new tab</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
