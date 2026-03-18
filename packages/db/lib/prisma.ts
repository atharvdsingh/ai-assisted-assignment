import "dotenv/config";
import { PrismaClient } from "../generated/prisma/client.js";

const prisma = new PrismaClient({
  datasource: {
    url: "postgresql://johndoe:randompassword@localhost:5432/mydb",
    }
});
export { prisma };