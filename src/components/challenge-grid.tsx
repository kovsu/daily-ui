"use client";

import { motion } from "framer-motion";

import { ChallengeCard } from "@/components/challenge-card";
import type { ChallengeMetadata } from "@/types/challenge";

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.06,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    transition: { duration: 0.4, ease: "easeOut" as const },
    y: 0,
  },
};

export const ChallengeGrid = ({
  challenges,
}: {
  challenges: ChallengeMetadata[];
}) => (
  <motion.div
    variants={container}
    initial="hidden"
    animate="show"
    className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-4"
  >
    {challenges.map((challenge) => (
      <motion.div key={challenge.id} variants={item}>
        <ChallengeCard challenge={challenge} />
      </motion.div>
    ))}
  </motion.div>
);
