"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

interface PromptBoxProps {
  content: string;
}

export const PromptBox = ({ content }: PromptBoxProps) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative rounded-[4px] border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-[#111]">
      <button
        onClick={handleCopy}
        aria-label="Copy prompt"
        className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded
                   text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200
                   hover:bg-zinc-200 dark:hover:bg-white/10
                   transition-colors duration-150"
      >
        {copied ? (
          <Check className="h-3.5 w-3.5 text-emerald-500" />
        ) : (
          <Copy className="h-3.5 w-3.5" />
        )}
      </button>

      <pre className="whitespace-pre-wrap font-mono text-[11px] leading-relaxed text-zinc-600 dark:text-zinc-400 p-4 pr-10">
        {content}
      </pre>
    </div>
  );
};
