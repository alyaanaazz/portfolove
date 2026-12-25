import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { SectionReveal } from "@/components/ui/section-reveal";
import { GalleryButton } from "@/components/ui/media-gallery-modal";
import { coursework, organizations } from "@/data/experience";

const groups = {
  current: {
    id: "experience",
    title: "Organizations & community",
    items: organizations.filter((item) => item.endDate === "Present"),
  },
  organizations: {
    id: "experience",
    title: "Organizations & community",
    items: organizations,
  },
  coursework: {
    id: "programs",
    title: "Coursework & open classes",
    items: coursework,
  },
};

export function ExperienceSection({ group = "current" }: { group?: keyof typeof groups }) {
  const { id, title, items } = groups[group];

  return (
    <SectionReveal
      id={id}
      className="mt-16 scroll-mt-20 border-t border-black/10 pt-12 dark:border-white/10 md:mt-20 md:pt-16"
    >
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          {group === "current" && (
            <p className="mb-4 text-sm font-medium uppercase tracking-[0.24em] text-maroon-800 dark:text-maroon-300">
              Experience
            </p>
          )}
          <h2 className="text-3xl font-semibold tracking-normal text-zinc-950 dark:text-white md:text-4xl">
            {title}
          </h2>
        </div>
        {group === "current" && (
          <Link href="/experience#experience" className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white">
            See all organizations <ArrowRight size={16} aria-hidden="true" />
          </Link>
        )}
      </div>
      <div className="space-y-5">
        {items.map((item) => (
          <article
            key={`${item.company}-${item.role}`}
            className="grid gap-5 rounded-2xl border border-black/10 bg-black/[0.03] p-6 transition hover:-translate-y-1 hover:border-black/20 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-white/20 md:grid-cols-[0.8fr_1.4fr]"
          >
            <div>
              {item.logo && (
                <Image
                  src={item.logo}
                  alt=""
                  width={48}
                  height={48}
                  className="mb-4 h-12 w-12 rounded-full object-cover"
                />
              )}
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                {item.startDate && item.startDate !== item.endDate
                  ? `${item.startDate} – ${item.endDate}`
                  : item.endDate}
              </p>
              <h3 className="mt-2 text-xl font-semibold text-zinc-950 dark:text-white">{item.role}</h3>
              <p className="mt-1 text-zinc-600 dark:text-zinc-400">
                {item.company} / {item.type}
              </p>
              {item.location && <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{item.location}</p>}
            </div>
            <div>
              <p className="leading-7 text-zinc-700 dark:text-zinc-300">{item.description}</p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-zinc-600 marker:text-maroon-800 dark:text-zinc-400 dark:marker:text-maroon-300">
                {item.achievements.map((achievement) => (
                  <li key={achievement}>{achievement}</li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap gap-2">
                {item.technologies.map((tech) => (
                  <span key={tech} className="rounded-full border border-black/10 px-3 py-1 text-xs text-zinc-600 dark:border-white/10 dark:text-zinc-400">
                    {tech}
                  </span>
                ))}
              </div>
              {item.gallery && item.gallery.length > 0 && (
                <div className="mt-6">
                  <GalleryButton title={item.company} media={item.gallery} />
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </SectionReveal>
  );
}

