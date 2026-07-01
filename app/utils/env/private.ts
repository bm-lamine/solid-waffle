import { createEnv } from "@t3-oss/env-core";
import * as v from "valibot";

export const env_private = createEnv({
  server: {
    DATABASE_URL: v.pipe(v.string(), v.url()),
    REDIS_URL: v.pipe(v.string(), v.url()),

    GITHUB_CLIENT_ID: v.pipe(v.string(), v.trim()),
    GITHUB_CLIENT_SECRET: v.pipe(v.string(), v.trim()),

    GOOGLE_CLIENT_ID: v.pipe(v.string(), v.trim()),
    GOOGLE_CLIENT_SECRET: v.pipe(v.string(), v.trim()),

    BETTER_AUTH_SECRET: v.pipe(v.string(), v.trim()),
    // -------------------------------------------------------------------------
    NODE_ENV: v.fallback(
      v.picklist(["development", "test", "production"]),
      "development",
    ),
  },

  runtimeEnv: process.env,

  emptyStringAsUndefined: true,
});
