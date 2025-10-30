import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash("password123", 10);

  await prisma.user.upsert({
    where: { email: "test@example.com" },
    update: {},
    create: {
      email: "test@example.com",
      username: "admin",
      password: passwordHash,
      profilePicture: null,
    },
  });
}

main()
  .then(() => console.log("success"))
  .catch(console.error)
  .finally(() => prisma.$disconnect());
