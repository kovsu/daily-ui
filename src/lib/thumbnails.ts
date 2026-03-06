import type { ComponentType } from "react";

import { SignUpPreview } from "@/app/challenges/001-sign-up/_components/preview";
import { CheckoutPreview } from "@/app/challenges/002-credit-card-checkout/_components/preview";

/**
 * Maps challenge ID → lightweight static preview component.
 * Add an entry here each time a new challenge is created.
 */
export const thumbnails: Record<string, ComponentType> = {
  "001": SignUpPreview,
  "002": CheckoutPreview,
};
