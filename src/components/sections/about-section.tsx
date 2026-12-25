import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";
import { SectionReveal } from "@/components/ui/section-reveal";
import { AboutIdCard } from "@/components/ui/about-id-card";

function AffiliationLink({ name }: { name: keyof typeof profile.affiliations }) {
  const { label, href, logo } = profile.affiliations[name];

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex max-w-full items-center gap-1 font-semibold text-zinc-950 underline decoration-black/20 underline-offset-4 transition hover:decoration-maroon-800 dark:text-white dark:decoration-white/20"
    >
      {label}
      <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-black/10 bg-white/90">
        <Image src={logo} alt="" width={16} height={16} className="h-4 w-4 object-contain" />
      </span>
      <ArrowUpRight size={14} aria-hidden="true" />
    </a>
  );
}

export function AboutSection() {
  return (
    <SectionReveal id="about" className="mt-16 border-t border-black/10 pt-12 dark:border-white/10 md:mt-20 md:pt-16">
      <div className="grid gap-10 md:grid-cols-[0.8fr_1.4fr] md:gap-16">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-maroon-800 dark:text-maroon-300">
            About
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-normal text-zinc-950 dark:text-white md:text-4xl">
            Designing with intention, building with curiosity.
          </h2>
          <AboutIdCard />
        </div>
        <div className="space-y-8 text-base leading-8 text-zinc-700 dark:text-zinc-300 md:text-lg">
          <p>
            
            I’m a third-year Computer Science student at{" "}
            <AffiliationLink name="university" /> and an incoming learner in the
            2027 cohort of the <AffiliationLink name="appleAcademy" /> at UC Jakarta.{" "}
            {profile.bio} I love sitting at the intersection of product management, design, 
            and engineering, especially breaking down messy problems, talking to users, and 
            turning ideas into prototypes people can actually try.
          </p>
          <p>
            That same habit of bringing structure to complex work carries into my internship in 
            Human Capital Organizational Capability at{" "}
            <AffiliationLink name="pertamina" />, where I document business processes and map 
            out clear ownership at every step. On campus, I bring people and programs together: I serve as Manager of Academy at{" "}
            <AffiliationLink name="compfest" />. to run bootcamps across software engineering, product management, data science, and UX, 
            while also driving partnerships and sponsorships as a Project Manager at{" "}
            <AffiliationLink name="bem" />.
          </p>
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="rounded-2xl border border-black/10 bg-black/[0.03] p-6 dark:border-white/10 dark:bg-white/[0.03]">
              <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-zinc-950 dark:text-white">
                Product
              </h3>
              <p className="mt-3 text-sm leading-7 text-zinc-600 dark:text-zinc-400">
                {profile.designPhilosophy}
              </p>
            </div>
            <div className="rounded-2xl border border-black/10 bg-black/[0.03] p-6 dark:border-white/10 dark:bg-white/[0.03]">
              <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-zinc-950 dark:text-white">
                Development
              </h3>
              <p className="mt-3 text-sm leading-7 text-zinc-600 dark:text-zinc-400">
                {profile.developmentPhilosophy}
              </p>
            </div>
          </div>
          <div className="mt-2 flex flex-wrap gap-x-3 gap-y-3">
            {profile.currentInterests.map((interest) => (
              <span
                key={interest}
                className="rounded-full border border-black/10 px-4 py-2 text-sm text-zinc-600 dark:border-white/10 dark:text-zinc-400"
              >
                {interest}
              </span>
            ))}
          </div>
        </div>
      </div>
    </SectionReveal>
  );
}
