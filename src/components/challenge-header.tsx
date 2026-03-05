"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { challenges } from "@/lib/challenges";

export const ChallengeHeader = () => {
  const pathname = usePathname();
  const segment = pathname.split("/").find(Boolean)?.[0].at(-1) ?? "";
  const [id, ...rest] = segment.split("-");
  const slug = rest.join("-");

  const challenge = challenges.find((c) => c.id === id && c.slug === slug);

  return (
    <header className="fixed top-0 inset-x-0 z-50 h-11 flex items-center px-5 bg-[#0a0a0a]/80 backdrop-blur-sm border-b border-white/[0.06]">
      <Link
        href="/"
        className="flex items-center gap-1.5 text-xs text-zinc-500 hover:text-zinc-200 transition-colors"
      >
        <ArrowLeft className="size-3.5" />
        Back
      </Link>

      {challenge && (
        <span className="absolute left-1/2 -translate-x-1/2 text-xs text-zinc-400">
          <span className="text-zinc-600 font-mono mr-1.5">{challenge.id}</span>
          {challenge.title}
        </span>
      )}
    </header>
  );
};
