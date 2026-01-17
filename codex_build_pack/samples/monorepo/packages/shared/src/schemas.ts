import { z } from "zod";

export const ProjectSettingsSchema = z.object({
  autonomyMode: z.enum(["STRICT", "GUIDED", "AUTO"]).default("GUIDED"),
  budgets: z.object({
    monthlyUsd: z.number().nonnegative().default(200),
    perRunUsd: z.number().nonnegative().default(3),
    maxChunksPerStep: z.number().int().positive().default(18)
  }).default({ monthlyUsd: 200, perRunUsd: 3, maxChunksPerStep: 18 }),
  externalSearch: z.object({
    mode: z.enum(["OFF", "ASK", "AUTO"]).default("ASK"),
    allowlistDomains: z.array(z.string()).default(["*.gov", "*.edu"])
  }).default({ mode: "ASK", allowlistDomains: ["*.gov", "*.edu"] }),
  crossProjectRetrieval: z.object({
    mode: z.enum(["OFF", "ASK", "ON"]).default("OFF")
  }).default({ mode: "OFF" })
});

export const CreateProjectSchema = z.object({
  name: z.string().min(1).max(120),
  settings: ProjectSettingsSchema.optional()
});

export const CreateRunSchema = z.object({
  title: z.string().min(1).max(200),
  request: z.string().min(1),
  constraints: z.object({
    audience: z.string().optional(),
    tone: z.string().optional(),
    lengthWords: z.tuple([z.number().int().positive(), z.number().int().positive()]).optional(),
    citationsRequired: z.boolean().default(true)
  }).default({ citationsRequired: true }),
  rubric: z.array(z.string()).default(["Clarity","Evidence","Structure","Counterarguments","Actionability"])
});

export const CritiqueSchema = z.object({
  summary: z.string(),
  strengths: z.array(z.string()).default([]),
  issues: z.array(z.object({
    severity: z.enum(["LOW","MEDIUM","HIGH"]),
    title: z.string(),
    detail: z.string(),
    suggestedFix: z.string().optional()
  })).default([]),
  rewritePlan: z.array(z.string()).default([]),
  needsExternalSearch: z.boolean().default(false),
  proposedQueries: z.array(z.string()).default([])
});
