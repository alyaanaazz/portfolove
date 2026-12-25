import type { Metadata } from "next";
import { AwardsSection } from "@/components/sections/awards-section";
import { BootcampsSection } from "@/components/sections/bootcamps-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { WorkExperienceSection } from "@/components/sections/work-experience-section";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: `Experience - ${profile.name}`,
  description: `Explore ${profile.name}’s internship at Pertamina Patra Niaga, bootcamps, academies, campus leadership, coursework, and awards.`,
};

export default function ExperiencePage() {
  return (
    <div className="pt-10">
      <h1 className="text-5xl font-semibold text-zinc-950 dark:text-white md:text-7xl">Experience</h1>
      <nav aria-label="Experience sections" className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-zinc-600 underline decoration-black/20 underline-offset-4 dark:text-zinc-300 dark:decoration-white/20">
        <a href="#work-experience">Work experience</a>
        <a href="#bootcamps">Bootcamps &amp; academies</a>
        <a href="#experience">Organizations</a>
        <a href="#programs">Coursework</a>
        <a href="#awards">Awards</a>
      </nav>
      <WorkExperienceSection />
      <BootcampsSection />
      <ExperienceSection group="organizations" />
      <ExperienceSection group="coursework" />
      <AwardsSection />
    </div>
  );
}

