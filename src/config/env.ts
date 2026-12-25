import { z } from "zod";

const serverSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
});

const clientSchema = z.object({
  NEXT_PUBLIC_APP_NAME: z.string().min(1).default("Trinity"),
  NEXT_PUBLIC_SITE_URL: z.string().url().default("http://localhost:3000"),
  NEXT_PUBLIC_API_BASE_URL: z.string().url(),
  NEXT_PUBLIC_STELLAR_NETWORK: z
    .enum(["testnet", "public", "futurenet", "local"])
    .default("testnet"),
  NEXT_PUBLIC_STELLAR_EXPLORER_BASE_URL: z.string().url(),
});

export type ServerEnv = z.infer<typeof serverSchema>;
export type ClientEnv = z.infer<typeof clientSchema>;

function formatIssues(issues: z.ZodIssue[]): string {
  return issues
    .map((issue) => `- ${issue.path.join(".") || "env"}: ${issue.message}`)
    .join("\n");
}

export function validateServerEnv(
  values: NodeJS.ProcessEnv = process.env,
): ServerEnv {
  const parsed = serverSchema.safeParse(values);
  if (!parsed.success) {
    throw new Error(`Invalid server environment variables:\n${formatIssues(parsed.error.issues)}`);
  }
  return parsed.data;
}

export function validateClientEnv(
  values: Record<string, string | undefined> = {
    NEXT_PUBLIC_APP_NAME: process.env.NEXT_PUBLIC_APP_NAME,
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
    NEXT_PUBLIC_API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL,
    NEXT_PUBLIC_STELLAR_NETWORK: process.env.NEXT_PUBLIC_STELLAR_NETWORK,
    NEXT_PUBLIC_STELLAR_EXPLORER_BASE_URL:
      process.env.NEXT_PUBLIC_STELLAR_EXPLORER_BASE_URL,
  },
): ClientEnv {
  const parsed = clientSchema.safeParse(values);
  if (!parsed.success) {
    throw new Error(`Invalid public environment variables:\n${formatIssues(parsed.error.issues)}`);
  }
  return parsed.data;
}

export const serverEnv = validateServerEnv();
export const publicEnv = validateClientEnv();
