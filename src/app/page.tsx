import React from "react";
import { ContributionGraph } from "@/components/portfolio/ContributionGraph";
import { HeroSection } from "@/components/portfolio/HeroSection";
import { SkillSets } from "@/components/portfolio/SkillSets";
import { AchievementsSection } from "@/components/portfolio/AchievementsSection";
import { ExperienceTimeline } from "@/components/portfolio/ExperienceTimeline";
import { EducationSection } from "@/components/portfolio/EducationSection";
import { ThoughtsSection } from "@/components/portfolio/ThoughtsSection";
import { HitMeUpFooter } from "@/components/portfolio/HitMeUpFooter";

export default function Home() {
  return (
    <main className="max-w-2xl mx-auto px-6 md:px-0">
      {/* Top Section: Year Selector + GitHub Contribution Heatmap */}
      <ContributionGraph />

      {/* Hero / Intro: Name, Alias, Highlighted Bio */}
      <HeroSection />

      {/* Skill Sets: Categories matched to real GitHub repositories */}
      <SkillSets />

      {/* Achievements & Certifications */}
      <AchievementsSection />

      {/* Experiences: LinkedIn-synced timeline */}
      <ExperienceTimeline />

      {/* Education: SMK Negeri 1 Surabaya */}
      <EducationSection />

      {/* Thoughts / Writeups: Centered card with direct writeup access */}
      <ThoughtsSection />

      {/* Footer: Hit Me Up + Social Links */}
      <HitMeUpFooter />
    </main>
  );
}
