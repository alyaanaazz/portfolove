import Image from "next/image";
import { ArrowUpRight, UsersRound, Workflow } from "lucide-react";
import { SectionReveal } from "@/components/ui/section-reveal";
import { profile } from "@/data/profile";

const responsibilities = [
  {
    icon: Workflow,
    title: "Process documentation",
    description:
      "I use the Process Classification Framework (PCF) to organize and document business processes across teams.",
  },
  {
    icon: UsersRound,
    title: "Role mapping",
    description:
      "I map responsibilities in a RASCI matrix so teams can see who handles each step and who needs to be consulted or informed.",
  },
];

export function WorkExperienceSection() {
  const company = profile.affiliations.pertamina;

  return (
    <SectionReveal
      id="work-experience"
      className="mt-16 scroll-mt-20 border-t border-black/10 pt-12 dark:border-white/10 md:mt-20 md:pt-16"
    >
      <h2 className="text-sm font-medium uppercase tracking-[0.24em] text-maroon-800 dark:text-maroon-300">
        Work Experience
      </h2>
      <article className="mt-6 grid gap-8 rounded-2xl border border-black/10 bg-white/40 p-6 dark:border-white/10 dark:bg-white/[0.04] md:p-9 lg:grid-cols-[1fr_1.15fr] lg:gap-12">
        <div className="self-center">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={company.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-800 hover:underline dark:text-zinc-200 sm:text-base"
            >
              <Image
                src={company.logo}
                alt=""
                width={48}
                height={48}
                className="size-12 shrink-0 rounded-xl bg-white object-contain"
              />
              {company.label}
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-700/10 px-3 py-1 text-xs font-medium text-emerald-800 dark:bg-emerald-400/10 dark:text-emerald-300">
              <span className="size-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400" />
              Present
            </span>
          </div>
          <h3 className="mt-5 text-balance text-xl font-semibold leading-tight text-zinc-950 dark:text-white sm:text-xl lg:text-3xl">
            Human Capital Organizational Capability Intern
          </h3>
        </div>
        <div className="space-y-6 border-t border-black/10 pt-7 dark:border-white/10 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
          {responsibilities.map(({ icon: Icon, title, description }) => (
            <div key={title} className="flex gap-4">
              <Icon size={20} className="mt-1 shrink-0 text-maroon-800 dark:text-maroon-300" aria-hidden="true" />
              <div>
                <h4 className="font-semibold text-zinc-950 dark:text-white">{title}</h4>
                <p className="mt-1 leading-7 text-zinc-700 dark:text-zinc-300">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </article>
    </SectionReveal>
  );
}
