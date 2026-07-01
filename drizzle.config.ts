import { type Config } from "drizzle-kit";
import { env_private } from "~/utils/env/private";

export default {
  dialect: "postgresql",
  schema: "./app/utils/db/schema.ts",
  dbCredentials: { url: env_private.DATABASE_URL },
  tablesFilter: ["infinity_*"],
  out: "./.drizzle/migrations",
} satisfies Config;
