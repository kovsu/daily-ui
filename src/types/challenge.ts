export interface InspirationLink {
  title: string;
  author?: string;
  url: string;
  source?: string;
}

export interface ChallengeMetadata {
  id: string;
  slug: string;
  title: string;
  description: string;
  tags: string[];
  completedAt?: string;
  inspiration?: InspirationLink[];
}
