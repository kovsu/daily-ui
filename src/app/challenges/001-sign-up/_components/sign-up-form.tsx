"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const getStrength = (password: string) => {
  let score = 0;
  if (password.length >= 8) {
    score += 1;
  }
  if (/[A-Z]/.test(password)) {
    score += 1;
  }
  if (/[0-9]/.test(password)) {
    score += 1;
  }
  if (/[^A-Za-z0-9]/.test(password)) {
    score += 1;
  }
  return score;
};

const STRENGTH_LABELS = ["", "Weak", "Fair", "Good", "Strong"];
const STRENGTH_COLORS = [
  "",
  "bg-red-500",
  "bg-amber-500",
  "bg-yellow-400",
  "bg-emerald-500",
];

export const SignUpForm = () => {
  const [password, setPassword] = useState("");
  const strength = getStrength(password);

  return (
    <div className="w-full max-w-sm px-4 py-8">
      {/* Brand */}
      <div className="mb-8 text-center">
        <span
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg
                     border border-zinc-200 dark:border-white/10
                     text-sm font-semibold text-zinc-800 dark:text-zinc-200"
        >
          D
        </span>
        <h2 className="mt-4 text-base font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
          Create your account
        </h2>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-500">
          Start building, one day at a time.
        </p>
      </div>

      <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
        <div className="space-y-1.5">
          <Label
            htmlFor="email"
            className="text-xs text-zinc-500 dark:text-zinc-400"
          >
            Email
          </Label>
          <Input
            id="email"
            type="email"
            placeholder="you@example.com"
            className="h-9 border-zinc-200 bg-white text-[13px]
                       placeholder:text-zinc-400
                       dark:border-white/10 dark:bg-white/5
                       dark:text-zinc-200 dark:placeholder:text-zinc-600
                       focus-visible:ring-blue-500/30"
          />
        </div>

        <div className="space-y-1.5">
          <Label
            htmlFor="username"
            className="text-xs text-zinc-500 dark:text-zinc-400"
          >
            Username
          </Label>
          <Input
            id="username"
            type="text"
            placeholder="yourname"
            className="h-9 border-zinc-200 bg-white text-[13px]
                       placeholder:text-zinc-400
                       dark:border-white/10 dark:bg-white/5
                       dark:text-zinc-200 dark:placeholder:text-zinc-600
                       focus-visible:ring-blue-500/30"
          />
        </div>

        <div className="space-y-1.5">
          <Label
            htmlFor="password"
            className="text-xs text-zinc-500 dark:text-zinc-400"
          >
            Password
          </Label>
          <Input
            id="password"
            type="password"
            placeholder="Min. 8 characters"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="h-9 border-zinc-200 bg-white text-[13px]
                       placeholder:text-zinc-400
                       dark:border-white/10 dark:bg-white/5
                       dark:text-zinc-200 dark:placeholder:text-zinc-600
                       focus-visible:ring-blue-500/30"
          />
          {password.length > 0 && (
            <div className="space-y-1 pt-0.5">
              <div className="flex gap-1">
                {[1, 2, 3, 4].map((seg) => (
                  <div
                    key={seg}
                    className={`h-0.5 flex-1 rounded-full transition-colors duration-300 ${
                      strength >= seg
                        ? STRENGTH_COLORS[strength]
                        : "bg-zinc-200 dark:bg-white/10"
                    }`}
                  />
                ))}
              </div>
              <p className="text-[11px] text-zinc-400 dark:text-zinc-600">
                {STRENGTH_LABELS[strength]}
              </p>
            </div>
          )}
        </div>

        <Button
          type="submit"
          className="w-full h-9 text-sm bg-[#1864FF] text-white hover:bg-[#0f52d9]
                     dark:bg-[#709EFF] dark:text-[#0a0a0a] dark:hover:bg-[#4d8aff]"
        >
          Create Account
        </Button>
      </form>

      <p className="mt-5 text-center text-xs text-zinc-400 dark:text-zinc-600">
        Already have an account?{" "}
        <a
          href="#"
          className="text-zinc-600 underline underline-offset-4 hover:text-[#1864FF]
                     dark:text-zinc-400 dark:hover:text-[#709EFF] transition-colors"
        >
          Sign in
        </a>
      </p>
    </div>
  );
};
