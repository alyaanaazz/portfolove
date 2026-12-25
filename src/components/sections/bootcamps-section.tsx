import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { GalleryButton } from "@/components/ui/media-gallery-modal";
import { SectionReveal } from "@/components/ui/section-reveal";
import { bootcamps } from "@/data/experience";

export function BootcampsSection() {
  return (
    <SectionReveal
      id="bootcamps"
      className="mt-16 scroll-mt-20 border-t border-black/10 pt-12 dark:border-white/10 md:mt-20 md:pt-16"
    >
      <h2 className="text-3xl font-semibold text-zinc-950 dark:text-white md:text-4xl">
        Bootcamps &amp; academies
      </h2>
      <div className="mt-8 grid gap-5 lg:grid-cols-3">
        {bootcamps.map((program) => (
          <article
            key={program.title}
            className="flex flex-col rounded-2xl border border-black/10 bg-white/40 p-6 dark:border-white/10 dark:bg-white/[0.04]"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Image
                src={program.logo}
                alt=""
                width={44}
                height={44}
                className={`size-11 rounded-xl bg-white object-contain ${program.logoHasPadding ? "" : "p-2"}`}
              />
              <p className="text-sm font-medium text-maroon-800 dark:text-maroon-300">
                {program.status}{program.year && ` · ${program.year}`}
              </p>
            </div>
            <h3 className="mt-5 text-xl font-semibold text-zinc-950 dark:text-white">
              {program.title}
            </h3>
            <p className="mt-1 text-sm font-medium leading-6 text-zinc-600 dark:text-zinc-400">
              {program.role}
            </p>
            <p className="mt-4 leading-7 text-zinc-700 dark:text-zinc-300">{program.description}</p>
            <div className="mt-auto flex flex-wrap items-center gap-4 pt-6">
              {program.website && (
                <a
                  href={program.website.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-semibold hover:underline"
                >
                  {program.website.label} <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              )}
              {program.project && (
                <Link
                  href={program.project.href}
                  className="inline-flex items-center gap-1 text-sm font-semibold hover:underline"
                >
                  View {program.project.title} <ArrowRight size={16} aria-hidden="true" />
                </Link>
              )}
              {program.gallery && <GalleryButton title={program.title} media={program.gallery} />}
            </div>
          </article>
        ))}
      </div>
    </SectionReveal>
  );
}
