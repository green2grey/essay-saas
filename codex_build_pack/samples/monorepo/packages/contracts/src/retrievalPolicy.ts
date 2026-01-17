import { z } from "zod";

export const RetrievalPolicySchema = z.object({
  mode: z
    .enum([
      "AUTO_INTERNAL_ONLY",
      "AUTO_INTERNAL_ASK_EXTERNAL",
      "ASK_ON_LOW_CONFIDENCE",
      "ALWAYS_ASK"
    ])
    .default("AUTO_INTERNAL_ASK_EXTERNAL"),

  budgets: z
    .object({
      maxRunCostUsd: z.number().default(25),
      maxRunDurationSec: z.number().default(300),
      maxRetrievalIterations: z.number().default(3),
      maxChunksPerIteration: z.number().default(20),
      maxTotalChunks: z.number().default(100)
    })
    .default({}),

  thresholds: z
    .object({
      minCoverageScore: z.number().min(0).max(1).default(0.8),
      minEvidenceDiversity: z.number().default(2),
      maxContradictionScore: z.number().min(0).max(1).default(0.3)
    })
    .default({}),

  external: z
    .object({
      enabled: z.boolean().default(false),
      preferredDomains: z.array(z.string()).default([]),
      blockedDomains: z.array(z.string()).default([]),
      maxExternalQueries: z.number().default(5)
    })
    .default({})
});

export type RetrievalPolicy = z.infer<typeof RetrievalPolicySchema>;
