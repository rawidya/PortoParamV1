import { DayContribution } from "./types";
import { RAWIDYA_CONTRIBUTIONS } from "@/data/rawidyaContributions";

export function generateYearContributions(year: number): {
  days: DayContribution[];
  totalContributions: number;
} {
  // If we have rawidya's real GitHub contributions for this year
  if (RAWIDYA_CONTRIBUTIONS[year] && RAWIDYA_CONTRIBUTIONS[year].days.length > 0) {
    const rawData = RAWIDYA_CONTRIBUTIONS[year];
    const days: DayContribution[] = rawData.days.map((d) => ({
      date: d.date,
      count: d.count || (d.level > 0 ? d.level * 2 : 0),
      level: (d.level >= 0 && d.level <= 4 ? d.level : 0) as 0 | 1 | 2 | 3 | 4,
    }));

    // Calculate actual total
    const totalContributions = days.reduce((acc, curr) => acc + curr.count, 0);

    return {
      days,
      totalContributions: totalContributions || parseInt(rawData.total) || 0,
    };
  }

  // Fallback for years before account creation (e.g. 2023)
  const days: DayContribution[] = [];
  const startDate = new Date(year, 0, 1);
  const endDate = new Date(year, 11, 31);

  let currentDate = new Date(startDate);
  while (currentDate <= endDate) {
    days.push({
      date: currentDate.toISOString().split("T")[0],
      count: 0,
      level: 0,
    });
    currentDate.setDate(currentDate.getDate() + 1);
  }

  return { days, totalContributions: 0 };
}
