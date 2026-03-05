import { ChallengeGrid } from "@/components/challenge-grid";
import { ThemeToggle } from "@/components/theme-toggle";
import { challenges } from "@/lib/challenges";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-white dark:bg-[#0a0a0a]">
      <main className="mx-auto w-full max-w-screen-sm flex-1 px-4 py-4 pb-20">
        {/* Nav */}
        <div className="mb-16 flex items-center justify-end">
          <ThemeToggle />
        </div>

        {/* Content */}
        <div className="flex flex-col">
          <p className="text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
            Working through the{" "}
            <a
              href="https://www.dailyui.co/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#1864FF] dark:text-[#709EFF] hover:underline underline-offset-4"
            >
              Daily UI 100 Challenge
            </a>{" "}
            — one component a day, vibe coded with AI.
          </p>

          <ChallengeGrid challenges={challenges} />
        </div>
      </main>
    </div>
  );
}
