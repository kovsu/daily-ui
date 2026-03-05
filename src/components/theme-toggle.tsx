"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export const ThemeToggle = () => {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  if (!mounted) {
    return <div className="h-[28px] w-[28px]" />;
  }

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      aria-label="Switch theme"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="relative flex h-[28px] items-center gap-2 rounded-lg px-2 py-1.5
                 text-zinc-400 hover:text-[#1864FF] dark:hover:text-[#709EFF]
                 hover:bg-[#1864FF]/8 dark:hover:bg-[#1864FF]/10
                 transition-all duration-200 active:scale-[0.98]"
    >
      {isDark ? (
        <Sun className="h-3.5 w-3.5" />
      ) : (
        <Moon className="h-3.5 w-3.5" />
      )}
    </button>
  );
};
