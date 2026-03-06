import type { ChallengeMetadata } from "@/types/challenge";

export const challenges: ChallengeMetadata[] = [
  {
    completedAt: "2026-03-04",
    description:
      "Create a sign up page, modal, form, or app screen related to signing up for something. It could be for a volunteer event, contest registration, a giveaway, or anything you can imagine.",
    id: "001",
    inspiration: [
      {
        source: "v0",
        title: "Sign Up Form with Password Strength Indicator",
        url: "https://v0.dev/community?q=sign+up+form+password",
      },
      {
        source: "v0",
        title: "Minimal Auth UI — Sign Up & Login",
        url: "https://v0.dev/community?q=auth+sign+up+minimal",
      },
      {
        source: "v0",
        title: "Multi-step Registration Form",
        url: "https://v0.dev/community?q=multi+step+registration+form",
      },
    ],
    slug: "sign-up",
    tags: ["form", "auth"],
    title: "Sign Up",
  },
  {
    completedAt: "2026-03-06",
    description:
      "Design a credit card checkout form or page. Don't forget the important elements such as the numbers, dates, security numbers, etc.",
    id: "002",
    inspiration: [
      {
        source: "v0",
        title: "Credit Card Payment Form",
        url: "https://v0.dev/community?q=credit+card+checkout",
      },
      {
        source: "v0",
        title: "Interactive Card Input with Preview",
        url: "https://v0.dev/community?q=credit+card+preview+form",
      },
    ],
    slug: "credit-card-checkout",
    tags: ["form", "checkout", "payment"],
    title: "Credit Card Checkout",
  },
];

export const getChallengeHref = (c: ChallengeMetadata) =>
  `/challenges/${c.id}-${c.slug}`;
