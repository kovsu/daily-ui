import Link from "next/link";

import { getChallengeHref } from "@/lib/challenges";
import { thumbnails } from "@/lib/thumbnails";
import type { ChallengeMetadata } from "@/types/challenge";

interface ChallengeCardProps {
  challenge: ChallengeMetadata;
}

export const ChallengeCard = ({ challenge }: ChallengeCardProps) => {
  const Preview = thumbnails[challenge.id];

  return (
    <Link href={getChallengeHref(challenge)}>
      <div
        className="group rounded-xl border border-zinc-200 dark:border-white/10 p-1
                   transition-colors duration-200
                   hover:border-zinc-300 dark:hover:border-white/20"
      >
        {/* Thumbnail */}
        <div className="h-48 w-full overflow-hidden rounded-lg bg-zinc-50 dark:bg-[#111] sm:h-40">
          {Preview ? <Preview /> : <div className="h-full w-full" />}
        </div>

        {/* Title */}
        <div className="p-1 pt-1.5">
          <h3 className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
            {challenge.title}
          </h3>
        </div>
      </div>
    </Link>
  );
};
