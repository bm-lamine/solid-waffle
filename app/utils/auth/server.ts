import { redisStorage } from "@better-auth/redis-storage";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { magicLink } from "better-auth/plugins";
import redis from "~/utils/cache/redis";
import { db } from "~/utils/db";
import { env_private } from "~/utils/env/private";
import { env_public } from "~/utils/env/public";

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: "pg",
    transaction: true,
    usePlural: true,
  }),

  secondaryStorage: redisStorage({
    client: redis,
    keyPrefix: "better-auth:",
  }),

  socialProviders: {
    github: {
      clientId: env_private.GITHUB_CLIENT_ID,
      clientSecret: env_private.GITHUB_CLIENT_SECRET,
    },
    google: {
      clientId: env_private.GOOGLE_CLIENT_ID,
      clientSecret: env_private.GOOGLE_CLIENT_SECRET,
    },
  },

  plugins: [
    magicLink({
      async sendMagicLink({ email, url }) {
        console.dir({ email, url });
      },
    }),
  ],

  secret: env_private.BETTER_AUTH_SECRET,
  baseURL: env_public.VITE_ORIGIN,
});
