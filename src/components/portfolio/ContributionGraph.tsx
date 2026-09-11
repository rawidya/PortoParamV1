"use client";

import React, { useState, useMemo } from "react";
import { generateYearContributions } from "@/lib/contributionUtils";
import { DayContribution } from "@/lib/types";

export const ContributionGraph: React.FC = () => {
  const years = [2023, 2024, 2025, 2026];
  const [selectedYear, setSelectedYear] = useState<number>(2026);
  const [hoveredDay, setHoveredDay] = useState<{
    day: DayContribution;
    x: number;
    y: number;
  } | null>(null);

  // Generate data for selected year
  const { days, totalContributions } = useMemo(() => {
    return generateYearContributions(selectedYear);
  }, [selectedYear]);

  // Group days into 7-day columns (weeks)
  const weeks = useMemo(() => {
    const result: DayContribution[][] = [];
    let currentWeek: DayContribution[] = [];

    // Figure out the day of the week for the first day to align start
    const firstDay = new Date(selectedYear, 0, 1).getDay(); // 0 is Sunday
    // Pad empty slots before first day
    for (let i = 0; i < firstDay; i++) {
      currentWeek.push({
        date: `pad-${i}`,
        count: 0,
        level: 0,
      });
    }

    days.forEach((day) => {
      currentWeek.push(day);
      if (currentWeek.length === 7) {
        result.push(currentWeek);
        currentWeek = [];
      }
    });

    if (currentWeek.length > 0) {
      result.push(currentWeek);
    }

    return result;
  }, [days, selectedYear]);

  // Get color for contribution level
  const getCellColor = (level: number, isPad: boolean) => {
    if (isPad) return "transparent";
    switch (level) {
      case 1:
        return "#9be9a8";
      case 2:
        return "#40c463";
      case 3:
        return "#30a14e";
      case 4:
        return "#216e39";
      default:
        return "var(--contrib-empty)";
    }
  };

  const monthLabels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  return (
    <section className="mt-12 md:mt-14">
      <div className="space-y-3">
        {/* Top Year Selector Buttons */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {years.map((year) => {
              const isSelected = selectedYear === year;
              return (
                <button
                  key={year}
                  type="button"
                  onClick={() => setSelectedYear(year)}
                  className={`h-8 px-3 text-xs md:text-sm font-medium rounded-md transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? "bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 shadow-sm"
                      : "bg-zinc-100/90 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700 hover:text-zinc-900 dark:hover:text-zinc-100"
                  }`}
                >
                  {year}
                </button>
              );
            })}
          </div>

          <div className="text-xs text-zinc-400 dark:text-zinc-500 font-mono hidden sm:block">
            {totalContributions.toLocaleString()} contributions
          </div>
        </div>

        {/* Heatmap Card */}
        <div className="relative py-4 px-4 md:px-6 bg-zinc-50/80 dark:bg-zinc-900/50 border border-zinc-200/80 dark:border-zinc-800 rounded-xl overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
          {/* Custom CSS var for empty cell */}
          <style jsx>{`
            :root { --contrib-empty: #f0f0f2; }
            .dark { --contrib-empty: #1c1c1e; }
          `}</style>

          {/* Scrollable Container */}
          <div className="overflow-x-auto pb-1 scrollbar-thin">
            <div className="min-w-[720px] select-none">
              {/* Month Headers */}
              <div className="flex text-[10px] text-zinc-400 dark:text-zinc-500 font-mono mb-1.5 pl-6 justify-between pr-2">
                {monthLabels.map((m) => (
                  <span key={m}>{m}</span>
                ))}
              </div>

              {/* Grid with 7 rows */}
              <div className="flex gap-1">
                {/* Weekday indicators */}
                <div className="flex flex-col justify-between text-[9px] text-zinc-400 dark:text-zinc-500 font-mono pr-1.5 h-[88px] py-0.5">
                  <span>Mon</span>
                  <span>Wed</span>
                  <span>Fri</span>
                </div>

                {/* Week Columns */}
                <div className="flex gap-1 flex-1">
                  {weeks.map((week, wIdx) => (
                    <div key={wIdx} className="flex flex-col gap-1">
                      {week.map((day, dIdx) => {
                        const isPad = day.date.startsWith("pad");
                        return (
                          <div
                            key={dIdx}
                            onMouseEnter={(e) => {
                              if (isPad) return;
                              const rect = e.currentTarget.getBoundingClientRect();
                              setHoveredDay({
                                day,
                                x: rect.left + rect.width / 2,
                                y: rect.top - 8,
                              });
                            }}
                            onMouseLeave={() => setHoveredDay(null)}
                            style={{ backgroundColor: getCellColor(day.level, isPad) }}
                            className={`w-[11px] h-[11px] rounded-[2px] transition-transform duration-100 ${
                              isPad
                                ? "pointer-events-none"
                                : "hover:scale-125 cursor-pointer ring-offset-1 hover:ring-1 hover:ring-zinc-400/50 dark:hover:ring-zinc-500/50"
                            }`}
                          />
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Footer legend */}
          <div className="mt-3 pt-2 border-t border-zinc-200/60 dark:border-zinc-700/60 flex items-center justify-between text-[11px] text-zinc-400 dark:text-zinc-500">
            <span className="sm:hidden font-mono">
              {totalContributions.toLocaleString()} in {selectedYear}
            </span>
            <div className="flex items-center gap-1.5 ml-auto">
              <span>Less</span>
              <span className="w-2.5 h-2.5 rounded-[2px] bg-[#f0f0f2] dark:bg-[#1c1c1e] inline-block"></span>
              <span className="w-2.5 h-2.5 rounded-[2px] bg-[#9be9a8] inline-block"></span>
              <span className="w-2.5 h-2.5 rounded-[2px] bg-[#40c463] inline-block"></span>
              <span className="w-2.5 h-2.5 rounded-[2px] bg-[#30a14e] inline-block"></span>
              <span className="w-2.5 h-2.5 rounded-[2px] bg-[#216e39] inline-block"></span>
              <span>More</span>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Tooltip */}
      {hoveredDay && (
        <div
          className="fixed pointer-events-none z-50 transform -translate-x-1/2 -translate-y-full px-2.5 py-1 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-[11px] rounded shadow-md whitespace-nowrap animate-in fade-in duration-100"
          style={{ left: hoveredDay.x, top: hoveredDay.y }}
        >
          <span className="font-semibold">{hoveredDay.day.count} contributions</span> on{" "}
          <span className="text-zinc-300 dark:text-zinc-600">
            {new Date(hoveredDay.day.date).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </span>
        </div>
      )}
    </section>
  );
};
