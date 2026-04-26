import { fileURLToPath } from "url";
import { z } from "zod";
import dotenv from "dotenv";
import path from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "production"]).default("development"),
  PORT: z.string().transform(Number).default(3000),
  MONGO_URI: z.url(),
  JWT_SECRET: z.string(),
  JWT_TTL: z.string().transform(Number).default(3600),
  GEMINI_API_KEY: z.string(),
  ASSEMBLY_AI_API_KEY: z.string(),
});

export type EnvConfig = z.infer<typeof envSchema>;

const parseEnv = (): EnvConfig => {
  dotenv.config({ path: path.join(__dirname, "../../.env") });

  const result = envSchema.safeParse(process.env);

  if (!result.success) {
    const errors = z.flattenError(result.error);
    console.error(
      "Environment variable validation failed:",
      errors.fieldErrors,
    );
    process.exit(1);
  }

  console.log("Environment variables loaded successfully:", result.data);

  return result.data;
};

export const env = parseEnv();
