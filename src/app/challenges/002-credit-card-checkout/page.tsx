import fs from "node:fs";
import path from "node:path";

import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";

import { InspirationSection } from "@/components/inspiration-section";
import { PromptBox } from "@/components/prompt-box";
import { ThemeToggle } from "@/components/theme-toggle";
import { challenges, getChallengeHref } from "@/lib/challenges";

import { CheckoutForm } from "./_components/checkout-form";

const CHALLENGE_ID = "002";
const CHALLENGE_SLUG = "credit-card-checkout";

const readPrompt = () => {
  try {
    return fs.readFileSync(
      path.join(
        process.cwd(),
        `content/challenges/${CHALLENGE_ID}-${CHALLENGE_SLUG}/prompt.md`
      ),
      "utf8"
    );
  } catch {
    return "";
  }
};

export default function CreditCardCheckoutPage() {
  const challenge = challenges.find((c) => c.id === CHALLENGE_ID);

  if (!challenge) {
    return (
      <div className="min-h-screen bg-white dark:bg-[#0a0a0a]">
        <main className="mx-auto w-full max-w-screen-sm px-4 py-4 pb-20">
          <p className="text-center text-sm text-zinc-500 dark:text-zinc-400">
            Challenge not found.
          </p>
        </main>
      </div>
    );
  }

  const currentIndex = challenges.findIndex((c) => c.id === CHALLENGE_ID);
  const prevChallenge = challenges[currentIndex - 1];
  const nextChallenge = challenges[currentIndex + 1];
  const promptContent = readPrompt();

  const completedDate = challenge.completedAt
    ? new Date(challenge.completedAt).toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
      })
    : null;

  return (
    <div className="min-h-screen bg-white dark:bg-[#0a0a0a]">
      <main className="mx-auto w-full max-w-screen-sm px-4 py-4 pb-20">
        {/* Nav */}
        <div className="mb-16 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full
                       bg-zinc-100 hover:bg-[#1864FF]/10
                       dark:bg-white/8 dark:hover:bg-[#709EFF]/15
                       text-zinc-500 hover:text-[#1864FF] dark:hover:text-[#709EFF]
                       transition-all duration-150 active:scale-[0.97]"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <ThemeToggle />
        </div>

        {/* Title + date */}
        <div className="mb-4">
          <h1 className="mb-1 text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
            {challenge.title}
          </h1>
          {completedDate && (
            <p className="text-sm text-zinc-400 dark:text-zinc-500">
              {completedDate}
            </p>
          )}
        </div>

        {/* Description */}
        <div className="mb-10">
          <p className="text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
            {challenge.description}
          </p>
        </div>

        {/* Demo container */}
        <div className="mb-10">
          <div
            className="relative z-0 flex min-h-[300px] items-center justify-center
                       overflow-hidden rounded-[4px]
                       border border-zinc-200 dark:border-white/10
                       bg-zinc-50 dark:bg-[#111]"
          >
            <CheckoutForm />
          </div>
        </div>

        {/* Prompt section */}
        {promptContent && (
          <div className="mb-10">
            <h2 className="mb-4 text-sm font-medium text-zinc-800 dark:text-zinc-200">
              Prompt
            </h2>
            <PromptBox content={promptContent} />
          </div>
        )}

        {/* Inspiration */}
        {challenge.inspiration && challenge.inspiration.length > 0 && (
          <InspirationSection links={challenge.inspiration} />
        )}

        {/* Prev / Next navigation */}
        <div className="mt-10 flex items-center justify-between">
          {prevChallenge ? (
            <Link
              href={getChallengeHref(prevChallenge)}
              className="flex items-center gap-1 text-sm text-zinc-400
                         hover:text-[#1864FF] dark:hover:text-[#709EFF] transition-colors"
            >
              <ArrowLeft className="h-3 w-3" />
              {prevChallenge.title}
            </Link>
          ) : (
            <div />
          )}
          {nextChallenge && (
            <Link
              href={getChallengeHref(nextChallenge)}
              className="flex items-center gap-1 text-sm text-zinc-400
                         hover:text-[#1864FF] dark:hover:text-[#709EFF] transition-colors"
            >
              {nextChallenge.title}
              <ArrowRight className="h-3 w-3" />
            </Link>
          )}
        </div>
      </main>
    </div>
  );
}
