import { ArrowUpRight } from "lucide-react";

import type { InspirationLink } from "@/types/challenge";

const V0Badge = () => (
    <span
      className="flex-shrink-0 inline-flex items-center justify-center h-4 w-6
                 rounded text-[9px] font-bold tracking-tight
                 bg-zinc-900 text-white dark:bg-white dark:text-zinc-900"
    >
      v0
    </span>
  );

interface InspirationSectionProps {
  links: InspirationLink[];
  moreUrl?: string;
}

export const InspirationSection = ({
  links,
  moreUrl = "https://v0.dev/community?q=sign+up+form",
}: InspirationSectionProps) => {
  if (!links.length) {
    return null;
  }

  return (
    <div className="mb-10">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
          Inspiration
        </h2>
        <a
          href={moreUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-0.5 text-[11px] text-zinc-400
                     hover:text-[#1864FF] dark:hover:text-[#709EFF] transition-colors"
        >
          More on v0 <ArrowUpRight className="h-3 w-3" />
        </a>
      </div>

      <div
        className="divide-y divide-zinc-100 dark:divide-white/[0.06]
                   rounded-lg border border-zinc-200 dark:border-white/10 overflow-hidden"
      >
        {links.map((link) => (
          <a
            key={link.url}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between px-4 py-3
                       bg-white dark:bg-[#111]
                       hover:bg-[#1864FF]/[0.03] dark:hover:bg-[#709EFF]/[0.06]
                       border-l-2 border-l-transparent
                       hover:border-l-[#1864FF] dark:hover:border-l-[#709EFF]
                       transition-all duration-150"
          >
            <div className="flex items-center gap-3 min-w-0">
              <V0Badge />
              <p className="text-sm text-zinc-700 dark:text-zinc-300 truncate leading-snug">
                {link.title}
              </p>
            </div>

            <ArrowUpRight
              className="flex-shrink-0 h-3.5 w-3.5 ml-3 text-zinc-300 dark:text-zinc-600
                         group-hover:text-[#1864FF] dark:group-hover:text-[#709EFF]
                         transition-colors"
            />
          </a>
        ))}
      </div>
    </div>
  );
};
