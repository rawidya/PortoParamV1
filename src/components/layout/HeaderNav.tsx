"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Headphones, HeadphoneOff, Volume2, Sparkles, Terminal, Moon, Sun, Music } from "lucide-react";
import { ambientPlayer, TRACK_INFO } from "@/lib/ambientAudio";
import { useTheme } from "@/components/common/ThemeProvider";

export const HeaderNav: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showTip, setShowTip] = useState(false);
  const { theme, toggleTheme, isLoaded } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!ambientPlayer) return;
    const unsubscribe = ambientPlayer.subscribe((playing) => {
      setIsPlaying(playing);
    });
    return () => unsubscribe();
  }, []);

  const toggleMusic = () => {
    if (!ambientPlayer) return;
    if (isPlaying) {
      ambientPlayer.stop();
    } else {
      ambientPlayer.start();
      setShowTip(true);
      setTimeout(() => setShowTip(false), 4000);
    }
  };

  const isDark = isLoaded ? theme === "dark" : false;

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        isScrolled
          ? "bg-white/85 dark:bg-zinc-950/85 backdrop-blur-md border-b border-zinc-100 dark:border-zinc-800 py-3 shadow-[0_1px_3px_rgba(0,0,0,0.02)]"
          : "bg-transparent py-5"
      }`}
    >
      <nav className="max-w-2xl mx-auto px-6 md:px-0 flex items-center justify-between">
        {/* Left minimal branding and section links */}
        <div className="flex items-center gap-5">
          <Link
            href="/"
            className="flex items-center gap-2.5 text-zinc-900 dark:text-zinc-100 transition-colors duration-200 text-sm font-serif italic group"
          >
            <img
              src="/logo.png"
              alt="Logo"
              className="w-5 h-5 object-contain transition-transform duration-300 group-hover:scale-110"
            />
            <span className="font-medium">rawidya</span>
          </Link>

          <div className="hidden sm:flex items-center gap-4 text-xs font-sans text-zinc-500 dark:text-zinc-400">
            <Link
              href="/#achievements"
              className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
            >
              Achievements
            </Link>
            <Link
              href="/writeups"
              className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors flex items-center gap-1 font-medium text-amber-700 dark:text-amber-400"
            >
              <Terminal className="w-3 h-3" />
              <span>Writeups</span>
            </Link>
          </div>
        </div>

        {/* Right Navigation Controls: Theme Toggle & Music Player */}
        <div className="relative flex items-center gap-2">
          <Link
            href="/writeups"
            className="sm:hidden text-xs text-amber-700 dark:text-amber-400 hover:text-amber-800 font-medium px-2 py-1 rounded bg-amber-50 dark:bg-amber-900/30"
          >
            Writeups
          </Link>

          {/* Black & White Theme Toggle Button */}
          <button
            type="button"
            id="theme-toggle"
            aria-label={isDark ? "Switch to white theme" : "Switch to black theme"}
            title={isDark ? "Switch to white theme" : "Switch to black theme"}
            onClick={toggleTheme}
            className="group flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-medium border border-zinc-200 dark:border-zinc-800 bg-zinc-50/80 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-zinc-100 hover:border-zinc-300 dark:hover:border-zinc-700 transition-all duration-200 shadow-sm cursor-pointer active:scale-95"
          >
            {isDark ? (
              <>
                <Sun className="w-3.5 h-3.5 text-amber-400 transition-transform group-hover:rotate-45" />
                <span className="hidden sm:inline font-mono text-[11px]">White</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-zinc-600 group-hover:text-zinc-900 transition-transform group-hover:-rotate-12" />
                <span className="hidden sm:inline font-mono text-[11px]">Black</span>
              </>
            )}
          </button>

          {/* Ambient Music Player Toggle */}
          <button
            type="button"
            onClick={toggleMusic}
            title={isPlaying ? "Click to pause Emberfire" : "Click to play Emberfire - HOYO-MiX"}
            className="group flex items-center gap-2 py-1.5 px-3 rounded-full text-xs transition-all duration-200 border border-transparent hover:border-zinc-200/80 dark:hover:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 cursor-pointer"
          >
            {isPlaying ? (
              <>
                <div className="flex items-center gap-1.5 text-zinc-800 dark:text-zinc-200">
                  <div className="flex items-end gap-0.5 h-3.5 w-3.5 pb-0.5">
                    <span className="w-0.5 bg-emerald-500 rounded-full animate-sound-1"></span>
                    <span className="w-0.5 bg-emerald-500 rounded-full animate-sound-2"></span>
                    <span className="w-0.5 bg-emerald-500 rounded-full animate-sound-3"></span>
                  </div>
                  <span className="font-medium text-zinc-800 dark:text-zinc-200">Playing Emberfire</span>
                </div>
                <Volume2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 animate-soft-pulse ml-0.5" />
              </>
            ) : (
              <>
                <span className="text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-800 dark:group-hover:text-zinc-200 transition-colors">
                  Not playing song
                </span>
                <HeadphoneOff className="w-4 h-4 text-zinc-400 dark:text-zinc-500 group-hover:text-zinc-600 dark:group-hover:text-zinc-300 transition-colors" />
              </>
            )}
          </button>

          {/* Toast notification when music starts */}
          {showTip && (
            <div className="absolute top-10 right-0 z-50 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-[11px] px-3 py-1.5 rounded-lg shadow-lg flex items-center gap-1.5 animate-in fade-in slide-in-from-top-1 duration-200 whitespace-nowrap">
              <Sparkles className="w-3 h-3 text-amber-400 dark:text-amber-600" />
              <span>Playing: Emberfire - HOYO-MiX</span>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
};
