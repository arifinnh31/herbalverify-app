import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "npx tsx prisma/seed.ts",
  },
  datasource: {
    // Untuk operasi DDL (db push, migrate), gunakan DIRECT_URL (port 5432, tanpa PgBouncer)
    // Untuk runtime app, PrismaClient akan menggunakan DATABASE_URL (port 6543, via PgBouncer)
    url: process.env["DIRECT_URL"],
  },
});
