import { createEnv } from "@t3-oss/env-core";
import * as v from "valibot";

export const env_public = createEnv({
  clientPrefix: "VITE_",

  client: {
    VITE_ORIGIN: v.pipe(v.string(), v.trim()),
  },

  runtimeEnv: import.meta.env,

  emptyStringAsUndefined: true,
});
