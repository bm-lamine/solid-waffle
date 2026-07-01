import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

import { env_private } from "~/utils/env/private";
import * as schema from "./schema";

const globalForDb = globalThis as unknown as { conn: postgres.Sql };
const conn = globalForDb.conn ?? postgres(env_private.DATABASE_URL);
if (env_private.NODE_ENV !== "production") globalForDb.conn = conn;

const db = drizzle(conn, { schema });
export { db, schema };
