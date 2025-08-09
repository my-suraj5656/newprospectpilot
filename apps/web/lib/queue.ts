import { Queue } from "bullmq";
import { Redis } from "ioredis";

export const connection = new Redis({
  port: parseInt(process.env.UPSTASH_REDIS_PORT || "30093"),
  host: process.env.UPSTASH_REDIS_HOST!,
  username: "default",
  password: process.env.REDIS_TOKEN!,
  tls: {},
});

export const leadQueue = new Queue("leadQueue", { connection });