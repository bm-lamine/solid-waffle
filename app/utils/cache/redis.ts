import { Redis } from "ioredis";
import { env_private } from "~/utils/env/private";

const redis = new Redis(env_private.REDIS_URL);

export default redis;
