import { Award, ExternalLink, FileText } from "lucide-react";
import { SectionReveal } from "@/components/ui/section-reveal";

const awards = [
  {
    title: "IFEST 2026 Hackathon Finalist",
    context: "HMIF Universitas Padjadjaran",
    certificateUrl:
      "https://drive.google.com/file/d/1fG6k_Rk5tAbakUYYw1EeNy0Ufxhi2hlD/view?usp=sharing",
  },
  {
    title: "BYTESFEST 2026 Hackathon Finalist",
    context: "HMP MIKROPTIK UNS",
    credentialUrl: "https://kegiatan.fkip.uns.ac.id/verify/20260726060490151",
    credentialLabel: "Credential ID",
    credentialId: "20260726060490151",
    certificateUrl:
      "https://drive.google.com/file/d/1gJxZogJ_SjnPA-UB1B4d5yE9vF25uSiW/view?usp=sharing",
  },
  {
    title: "Best Mentee in Product Management",
    context: "SISTECH 2026 Portfolio Program by RISTEK Fasilkom UI",
    credentialUrl:
      "https://api.verify.ristek.cs.ui.ac.id/verify/certification/pdf/R2026-5375-1713",
    credentialLabel: "Program certificate ID",
    credentialId: "R2026-5375-1713",
    certificateUrl:
      "https://drive.google.com/file/d/1T6zeUVY42YdIDlhqgrYko-wmXsKLIODd/view?usp=sharing",
  },
  {
    title: "Most Outstanding Final Project",
    context: "SisPro · SISTECH 2026 Portfolio Program by RISTEK Fasilkom UI",
    certificateUrl:
      "https://drive.google.com/file/d/1b_FQ0yaYkZIfMT0xcYDEPUZghEVNS19h/view?usp=sharing",
  },
  {
    title: "STACK 2026 Semifinalist",
    context: "GDGoC @ ITB",
  },
];

export function AwardsSection() {
  return (
    <SectionReveal
      id="awards"
      className="mt-16 scroll-mt-20 border-t border-black/10 pt-12 dark:border-white/10 md:mt-20 md:pt-16"
    >
      <p className="text-sm font-medium uppercase tracking-[0.24em] text-maroon-800 dark:text-maroon-300">
        Awards
      </p>
      <h2 className="mt-4 text-3xl font-semibold tracking-normal text-zinc-950 dark:text-white md:text-4xl">
        Recognition and milestones.
      </h2>
      <div className="mt-8 divide-y divide-black/10 rounded-2xl border border-black/10 bg-black/[0.03] px-5 dark:divide-white/10 dark:border-white/10 dark:bg-white/[0.03] sm:px-7">
        {awards.map((award) => (
          <article
            key={award.title}
            className="flex flex-col gap-4 py-6 lg:flex-row lg:items-center lg:justify-between"
          >
            <div className="flex items-start gap-3 sm:gap-5">
              <Award className="mt-1 shrink-0 text-maroon-800 dark:text-maroon-300" size={22} aria-hidden="true" />
              <div>
                <h3 className="text-lg font-semibold text-zinc-950 dark:text-white sm:text-xl">
                  {award.title}
                </h3>
                <p className="mt-1 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                  {award.context}
                </p>
                {award.credentialId && (
                  <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
                    {award.credentialLabel} {award.credentialId}
                  </p>
                )}
              </div>
            </div>
            {award.certificateUrl && (
              <div className="flex flex-wrap items-center gap-3 sm:pl-[42px] lg:shrink-0 lg:pl-0">
                {award.credentialUrl && (
                  <a
                    href={award.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Verify credential for ${award.title}`}
                    className="inline-flex items-center gap-2 rounded-full border border-black/10 px-4 py-2 text-sm font-medium text-zinc-800 transition-colors hover:bg-black/[0.05] dark:border-white/10 dark:text-zinc-200 dark:hover:bg-white/[0.06]"
                  >
                    <ExternalLink size={15} aria-hidden="true" />
                    Verify credential
                  </a>
                )}
                <a
                  href={award.certificateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View certificate for ${award.title}`}
                  className="inline-flex items-center gap-2 rounded-full bg-zinc-950 px-4 py-2 text-sm font-medium text-white transition-transform hover:scale-[1.02] dark:bg-white dark:text-zinc-950"
                >
                  <FileText size={15} aria-hidden="true" />
                  View certificate
                </a>
              </div>
            )}
          </article>
        ))}
      </div>
    </SectionReveal>
  );
}
