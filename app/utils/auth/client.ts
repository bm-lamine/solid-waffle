import { magicLinkClient } from "better-auth/client/plugins";
import { createAuthClient } from "better-auth/react";
import { env_public } from "~/utils/env/public";

export const authClient = createAuthClient({
  plugins: [magicLinkClient()],
  baseURL: env_public.VITE_ORIGIN,
});
